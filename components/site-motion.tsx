"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"

const revealTargets = [
  "main .reveal-words", "main .section-sub", "main [data-illus]", "main [data-portrait]",
  "main [data-stagger] > *", "main [data-line]", "main .team-copy > :not(h2)",
  "main .faq-item", "main .areas-strip", "main .topic__body > :not(ul):not(ol)",
  "main .resolutions__foot", "main .article-body > *", "main .consult-form", "main .channels > div",
  "main .legal-sources", "main .blog-row",
  ".footer-links",
].join(",")

export function SiteMotion() {
  const pathname = usePathname()

  useEffect(() => {
    if (pathname.startsWith("/admin")) return

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let lenis: Lenis | undefined
    let observer: IntersectionObserver | undefined
    let elements: HTMLElement[] = []

    function clearMotion() {
      lenis?.destroy()
      observer?.disconnect()
      elements.forEach(element => element.removeAttribute("data-scroll-reveal"))
      elements = []
    }

    function setupMotion() {
      clearMotion()
      if (preference.matches) return

      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        wheelMultiplier: 0.95,
        syncTouch: false,
        anchors: { offset: -88 },
        stopInertiaOnNavigate: true,
        allowNestedScroll: true,
      })

      if (!("IntersectionObserver" in window)) return
      observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return
          target.setAttribute("data-scroll-reveal", "visible")
          observer?.unobserve(target)
        })
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0 })

      // Content is rendered and readable before this enhancement runs. Only
      // elements below the initial viewport are prepared for a scroll reveal.
      elements = Array.from(document.querySelectorAll<HTMLElement>(revealTargets))
      elements.forEach(element => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return
        element.setAttribute("data-scroll-reveal", "pending")
        observer?.observe(element)
      })
    }

    const frame = requestAnimationFrame(setupMotion)
    preference.addEventListener("change", setupMotion)
    return () => {
      cancelAnimationFrame(frame)
      preference.removeEventListener("change", setupMotion)
      clearMotion()
    }
  }, [pathname])

  return null
}
