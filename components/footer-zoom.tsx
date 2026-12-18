"use client"

import { useEffect, useRef, type ReactNode } from "react"

/** The closing wordmark arrives small in the lower-left corner of a pinned
 *  stage. While the stage stays pinned, scrolling grows it toward the center;
 *  at the end the eyebrow and the contacts fade in on the same screen, so the
 *  whole closing reads at once before the page continues. */
export function FooterZoom({ eyebrow, after, children }: { eyebrow?: ReactNode; after?: ReactNode; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current, brand = brandRef.current
    if (!track || !stage || !brand) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0

    function update() {
      frame = 0
      if (!track || !stage || !brand) return
      const stageTop = parseFloat(getComputedStyle(stage).top) || 0
      // The last 18% of the travel is a hold, so the finished screen stays put.
      const travel = (track.offsetHeight - stage.offsetHeight) * .82
      const top = track.getBoundingClientRect().top
      const raw = travel > 0 ? (stageTop - top) / travel : 1
      const progress = Math.max(0, Math.min(1, raw))
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2

      const W = stage.clientWidth, H = stage.clientHeight
      const bw = brand.offsetWidth, bh = brand.offsetHeight
      const mobile = W < 700
      const small = Math.min(1, Math.max(.25, (mobile ? 140 : 240) / bw))
      const bottom = Math.max(24, H * .08)
      // Start: lower-left corner. End: centered, a little above the middle
      // to leave the lower part of the screen to the contacts.
      const startX = bw * small / 2 - W / 2
      const startY = H / 2 - bottom - bh * small / 2
      const endY = -H * (mobile ? .16 : .12)
      const x = startX * (1 - eased)
      const y = startY + (endY - startY) * eased
      brand.style.transform = `translate(${x}px, ${y}px) scale(${small + (1 - small) * eased})`
      track.style.setProperty("--zoom-progress", eased.toFixed(4))
      track.toggleAttribute("data-zoom-done", eased > .9)
    }

    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }

    function configure() {
      cancelAnimationFrame(frame); frame = 0
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
      if (!track || !brand) return
      if (preference.matches) {
        track.removeAttribute("data-zoom-active")
        brand.style.transform = ""
        return
      }
      track.setAttribute("data-zoom-active", "true")
      update()
      window.addEventListener("scroll", queue, { passive: true })
      window.addEventListener("resize", queue, { passive: true })
    }

    configure()
    preference.addEventListener("change", configure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
      preference.removeEventListener("change", configure)
    }
  }, [])

  return <div ref={trackRef} className="footer-zoom-track">
    <div ref={stageRef} className="footer-zoom-stage">
      {eyebrow && <div className="footer-zoom-eyebrow">{eyebrow}</div>}
      <div ref={brandRef} className="footer-brand-zoom">{children}</div>
      {after && <div className="footer-zoom-after">{after}</div>}
    </div>
  </div>
}
