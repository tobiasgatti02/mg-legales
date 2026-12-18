"use client"

import { useEffect, useState, type CSSProperties } from "react"

/** A fountain pen writes one line in ink dots, the same stipple used across the
 *  site. The dots thin out and spread as the ink runs dry, and the nib stalls. */
const route = "M40 120 C 90 40, 140 40, 170 110 S 250 180, 290 100 S 370 30, 410 110 C 430 150, 490 170, 530 100 S 610 40, 650 110 C 670 150, 720 160, 760 110 S 800 80, 820 100"
const DURATION = 3.8, START = .3

type Dot = { x: number; y: number; r: number; t: number }

function random(seed: number) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
}

function makeDots(): Dot[] {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
  path.setAttribute("d", route)
  const length = path.getTotalLength(), rand = random(7), dots: Dot[] = []
  for (let s = 0; s < length;) {
    const k = s / length
    // Ink: dense and wide until halfway, then thinner, sparser and patchier.
    const dry = Math.max(0, (k - .45) / .55)
    const step = 1.5 + 13 * dry ** 1.8
    const perStep = Math.max(1, Math.round(3.2 * (1 - dry) ** 1.4))
    const keep = 1 - .72 * dry ** 1.3
    const a = path.getPointAtLength(s), b = path.getPointAtLength(Math.min(length, s + .5))
    const dx = b.x - a.x, dy = b.y - a.y, n = Math.hypot(dx, dy) || 1
    for (let i = 0; i < perStep; i++) {
      if (rand() > keep) continue
      const spread = (rand() - .5) * (4.6 * (1 - dry) + 1.2)
      const along = (rand() - .5) * step * .6
      dots.push({ x: a.x - dy / n * spread + dx / n * along, y: a.y + dx / n * spread + dy / n * along, r: (1.05 + rand() * .5) * (1 - .55 * dry), t: START + DURATION * k })
    }
    s += step
  }
  // The nib scratches the paper a few times with no ink left.
  const end = path.getPointAtLength(length)
  for (let i = 0; i < 9; i++) dots.push({ x: end.x + 4 + rand() * 18, y: end.y - 8 + rand() * 16, r: .45 + rand() * .3, t: START + DURATION + .15 + i * .08 })
  return dots
}

export function DryPen() {
  const [dots, setDots] = useState<Dot[]>([])
  useEffect(() => { setDots(makeDots()) }, [])
  return <svg className="dry-pen" viewBox="0 0 900 220" role="img" aria-label="Una pluma escribe una línea con puntos de tinta y se queda seca">
    <g className="dry-pen__dots">
      {dots.map((dot, index) => <circle key={index} cx={dot.x.toFixed(1)} cy={dot.y.toFixed(1)} r={dot.r.toFixed(2)} style={{ animationDelay: `${dot.t.toFixed(3)}s` } as CSSProperties} />)}
    </g>
    {dots.length > 0 && <g className="dry-pen__nib" style={{ offsetPath: `path("${route}")`, animationDelay: `${START}s, ${START + DURATION + .05}s` }}>
      <g transform="rotate(32) translate(0 -2)">
        <path d="M0 0 L-9 -34 Q-9 -46 0 -54 Q9 -46 9 -34 Z" />
        <path className="dry-pen__slit" d="M0 -4 L0 -30" />
        <circle className="dry-pen__hole" cx="0" cy="-32" r="2.6" />
        <rect x="-13" y="-120" width="26" height="68" rx="4" />
      </g>
    </g>}
  </svg>
}
