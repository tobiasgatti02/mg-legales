"use client"

import { useEffect, useRef, type ReactNode } from "react"

/** The closing is one pinned screen and the last thing on the page.
 *  The wordmark sits in its final place in a centered block (eyebrow, wordmark,
 *  contacts); scrolling moves it there from the lower-left corner, small, and
 *  then the rest of the block and the footer fade in around it. When the page
 *  ends, the whole closing rests centered and complete on screen. */
export function FooterZoom({ eyebrow, after, base, children }: { eyebrow?: ReactNode; after?: ReactNode; base?: ReactNode; children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const brandRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current, brand = brandRef.current
    if (!track || !stage || !brand) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    // Layout of the wordmark at rest, measured without the transform.
    let rest = { x: 0, y: 0, w: 1, h: 1, W: 1, H: 1 }

    function measure() {
      if (!stage || !brand) return
      brand.style.transform = "none"
      const s = stage.getBoundingClientRect(), b = brand.getBoundingClientRect()
      rest = { x: b.left - s.left + b.width / 2, y: b.top - s.top + b.height / 2, w: b.width, h: b.height, W: s.width, H: s.height }
    }

    function update() {
      frame = 0
      if (!track || !stage || !brand) return
      const stageTop = parseFloat(getComputedStyle(stage).top) || 0
      // The last part of the travel is a hold, so the finished screen stays put.
      const travel = (track.offsetHeight - stage.offsetHeight) * .8
      const top = track.getBoundingClientRect().top
      const progress = travel > 0 ? Math.max(0, Math.min(1, (stageTop - top) / travel)) : 1
      const eased = progress < .5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2

      const mobile = rest.W < 700
      const small = Math.min(1, Math.max(.22, (mobile ? 140 : 240) / rest.w))
      const pad = mobile ? 20 : Math.max(28, rest.W * .045)
      const startX = pad + rest.w * small / 2
      const startY = rest.H - pad - rest.h * small / 2
      const x = (startX - rest.x) * (1 - eased)
      const y = (startY - rest.y) * (1 - eased)
      brand.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(small + (1 - small) * eased).toFixed(4)})`
      track.style.setProperty("--zoom-progress", eased.toFixed(4))
      track.toggleAttribute("data-zoom-done", eased > .9)
    }

    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = () => { measure(); queue() }

    function configure() {
      cancelAnimationFrame(frame); frame = 0
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", resize)
      if (!track || !brand) return
      if (preference.matches) {
        track.removeAttribute("data-zoom-active")
        brand.style.transform = ""
        return
      }
      track.setAttribute("data-zoom-active", "true")
      measure(); update()
      window.addEventListener("scroll", queue, { passive: true })
      window.addEventListener("resize", resize, { passive: true })
    }

    configure()
    document.fonts?.ready.then(resize)
    preference.addEventListener("change", configure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", resize)
      preference.removeEventListener("change", configure)
    }
  }, [])

  return <div ref={trackRef} className="footer-zoom-track">
    <div ref={stageRef} className="footer-zoom-stage">
      <div className="footer-zoom-center">
        {eyebrow && <div className="footer-zoom-eyebrow">{eyebrow}</div>}
        <div ref={brandRef} className="footer-brand-zoom">{children}</div>
        {after && <div className="footer-zoom-after">{after}</div>}
      </div>
      {base && <div className="footer-zoom-base">{base}</div>}
    </div>
  </div>
}
