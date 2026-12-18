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

    // Scroll sets the target; what is shown eases toward it every frame, so a
    // quick flick still plays as a visible movement instead of a jump.
    let target = 0, shown = 0

    function readTarget() {
      if (!track || !stage) return 0
      const stageTop = parseFloat(getComputedStyle(stage).top) || 0
      // The last part of the travel is a hold, so the finished screen stays put.
      const travel = (track.offsetHeight - stage.offsetHeight) * .86
      const top = track.getBoundingClientRect().top
      return travel > 0 ? Math.max(0, Math.min(1, (stageTop - top) / travel)) : 1
    }

    function render(progress: number) {
      if (!track || !brand) return
      // Phases over the scroll: the monogram writes itself in the corner first
      // (5–60 %), the wordmark travels and grows from 20 to 80 %, and the
      // contacts and footer settle in at the end.
      const phase = (from: number, to: number) => Math.max(0, Math.min(1, (progress - from) / (to - from)))
      const zoom = (1 - Math.cos(Math.PI * phase(.2, .8))) / 2

      const mobile = rest.W < 700
      const small = Math.min(1, Math.max(.22, (mobile ? 150 : 260) / rest.w))
      const pad = mobile ? 20 : Math.max(28, rest.W * .045)
      const startX = pad + rest.w * small / 2
      const startY = rest.H - pad - rest.h * small / 2
      const x = (startX - rest.x) * (1 - zoom)
      const y = (startY - rest.y) * (1 - zoom)
      brand.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(small + (1 - small) * zoom).toFixed(4)})`
      track.style.setProperty("--zoom-progress", zoom.toFixed(4))
      track.style.setProperty("--draw-progress", progress.toFixed(4))
      track.style.setProperty("--settle-progress", phase(.74, .92).toFixed(4))
      track.toggleAttribute("data-zoom-done", progress > .9)
    }

    function update() {
      frame = 0
      target = readTarget()
      shown += (target - shown) * .12
      if (Math.abs(target - shown) < .0008) shown = target
      render(shown)
      if (shown !== target) frame = requestAnimationFrame(update)
    }

    // Jumps straight to the scroll position (first paint, resize, anchors).
    function snap() { target = shown = readTarget(); render(shown) }

    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = () => { measure(); snap() }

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
      measure(); snap()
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
