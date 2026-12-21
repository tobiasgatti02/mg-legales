"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

type ClientEvent = "page_view" | "whatsapp_click" | "phone_click" | "email_click" | "map_click" | "form_submit"

function sessionId() {
  try {
    let id = sessionStorage.getItem("mg-sid")
    if (!id) { id = Math.random().toString(36).slice(2, 14).padEnd(12, "0"); sessionStorage.setItem("mg-sid", id) }
    return id
  } catch { return "" }
}

type Attribution = { source: string; medium: string; campaign: string; landing: string }
let currentAttribution: Attribution | undefined
function sessionAttribution(): Attribution {
  if (currentAttribution) return currentAttribution
  try {
    const saved = sessionStorage.getItem("mg-attribution")
    if (saved) return currentAttribution = JSON.parse(saved)
  } catch { /* storage unavailable */ }
  const params = new URLSearchParams(window.location.search)
  let referrer = ""
  try { referrer = new URL(document.referrer).hostname } catch { /* direct visit */ }
  const external = referrer && !/^(www\.)?mglegales\.com$/i.test(referrer)
  const paidGoogle = params.has("gclid") || params.has("gbraid") || params.has("wbraid")
  currentAttribution = {
    source: params.get("utm_source") || (paidGoogle ? "google" : external ? referrer : "Directo"),
    medium: params.get("utm_medium") || (paidGoogle ? "cpc" : external ? "referencia" : ""),
    campaign: params.get("utm_campaign") || "",
    landing: window.location.pathname,
  }
  try { sessionStorage.setItem("mg-attribution", JSON.stringify(currentAttribution)) } catch { /* storage unavailable */ }
  return currentAttribution
}

/** Sends one first-party event. Nothing is sent from the admin. */
export function sendEvent(type: ClientEvent, target = "") {
  const path = window.location.pathname
  if (!/^(www\.)?mglegales\.com$/i.test(window.location.hostname) || path.startsWith("/admin")) return
  const body = JSON.stringify({ type, path, target, sid: sessionId(), ...sessionAttribution() })
  if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" })))
    void fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {})
}

function classify(href: string): ClientEvent | undefined {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return "whatsapp_click"
  if (href.startsWith("tel:")) return "phone_click"
  if (href.startsWith("mailto:")) return "email_click"
  if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps/i.test(href)) return "map_click"
}

export function SiteAnalytics() {
  const pathname = usePathname()
  useEffect(() => { sendEvent("page_view") }, [pathname])
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!link) return
      const type = classify(link.href)
      if (!type) return
      const area = link.closest("[data-track-area]")?.getAttribute("data-track-area")
        || (link.closest(".floating-contact") ? "Botón flotante" : link.closest("header") ? "Encabezado" : link.closest("footer, .footer-contacts") ? "Pie de página" : "Contenido")
      const label = (link.getAttribute("aria-label") || link.textContent || "").trim().replace(/\s+/g, " ")
      const phone = type === "whatsapp_click" ? link.href.match(/(?:wa\.me\/|[?&]phone=)(\+?\d+)/i)?.[1]
        : type === "phone_click" ? link.href.replace(/^tel:/i, "") : undefined
      const destination = phone && !label.includes(phone) ? ` · ${phone}` : ""
      sendEvent(type, `${area} · ${label}${destination}`.slice(0, 80))
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])
  return null
}
