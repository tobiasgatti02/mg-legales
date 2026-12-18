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

/** Sends one first-party event. Nothing is sent from the admin. */
export function sendEvent(type: ClientEvent, target = "") {
  const path = window.location.pathname
  if (path.startsWith("/admin")) return
  const body = JSON.stringify({ type, path, target, sid: sessionId() })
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
      sendEvent(type, (area || link.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80))
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])
  return null
}
