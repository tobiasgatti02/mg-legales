import "server-only"

type Campaign = { id: string; name: string; impressions: number; clicks: number; spend: number; conversions: number }
export type AdsReport = { status: "connected"; currency: string; campaigns: Campaign[]; spend: number; conversions: number; clicks: number; impressions: number } | { status: "unconfigured" | "unavailable" }

export async function googleAdsReport(start: string, end: string): Promise<AdsReport> {
  const { GOOGLE_ADS_CUSTOMER_ID, GOOGLE_ADS_DEVELOPER_TOKEN, GOOGLE_ADS_CLIENT_ID, GOOGLE_ADS_CLIENT_SECRET, GOOGLE_ADS_REFRESH_TOKEN, GOOGLE_ADS_LOGIN_CUSTOMER_ID, GOOGLE_ADS_PRODUCTION_CAMPAIGN_IDS } = process.env
  const customer = GOOGLE_ADS_CUSTOMER_ID?.replace(/-/g, "")
  const campaignIds = GOOGLE_ADS_PRODUCTION_CAMPAIGN_IDS?.split(",").map(id => id.trim()).filter(Boolean) ?? []
  if (!customer || !/^\d+$/.test(customer) || !GOOGLE_ADS_DEVELOPER_TOKEN || !GOOGLE_ADS_CLIENT_ID || !GOOGLE_ADS_CLIENT_SECRET || !GOOGLE_ADS_REFRESH_TOKEN || !campaignIds.length || campaignIds.some(id => !/^\d+$/.test(id))) return { status: "unconfigured" }
  try {
    const auth = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST", body: new URLSearchParams({ client_id: GOOGLE_ADS_CLIENT_ID, client_secret: GOOGLE_ADS_CLIENT_SECRET, refresh_token: GOOGLE_ADS_REFRESH_TOKEN, grant_type: "refresh_token" }),
      cache: "no-store", signal: AbortSignal.timeout(8000),
    })
    if (!auth.ok) return { status: "unavailable" }
    const { access_token } = await auth.json()
    const headers = { Authorization: `Bearer ${access_token}`, "developer-token": GOOGLE_ADS_DEVELOPER_TOKEN, "Content-Type": "application/json", ...(GOOGLE_ADS_LOGIN_CUSTOMER_ID ? { "login-customer-id": GOOGLE_ADS_LOGIN_CUSTOMER_ID.replace(/-/g, "") } : {}) }
    const response = await fetch(`https://googleads.googleapis.com/v26/customers/${customer}/googleAds:searchStream`, {
      method: "POST", headers, cache: "no-store", signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ query: `SELECT customer.currency_code, campaign.id, campaign.name, metrics.impressions, metrics.clicks, metrics.cost_micros, metrics.conversions FROM campaign WHERE segments.date BETWEEN '${start}' AND '${end}' AND campaign.id IN (${campaignIds.join(",")})` }),
    })
    if (!response.ok) return { status: "unavailable" }
    type Result = { customer?: { currencyCode?: string }; campaign: { id: string; name: string }; metrics?: { impressions?: string; clicks?: string; costMicros?: string; conversions?: number } }
    const chunks = await response.json() as { results?: Result[] }[]
    const results = chunks.flatMap(chunk => chunk.results ?? [])
    const campaigns = results.map(({ campaign, metrics }) => ({ id: campaign.id, name: campaign.name, impressions: Number(metrics?.impressions || 0), clicks: Number(metrics?.clicks || 0), spend: Number(metrics?.costMicros || 0) / 1_000_000, conversions: Number(metrics?.conversions || 0) })).sort((a, b) => b.spend - a.spend)
    const currency = results[0]?.customer?.currencyCode || ""
    return { status: "connected", currency, campaigns, ...campaigns.reduce((total, campaign) => ({ spend: total.spend + campaign.spend, conversions: total.conversions + campaign.conversions, clicks: total.clicks + campaign.clicks, impressions: total.impressions + campaign.impressions }), { spend: 0, conversions: 0, clicks: 0, impressions: 0 }) }
  } catch { return { status: "unavailable" } }
}
