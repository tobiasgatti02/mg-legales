export function BrandMark({dot=true}: {dot?:boolean}) {
  return <svg className="brand-mark" viewBox={dot ? "0 0 77 45" : "0 0 72 45"} fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="2.65" strokeLinecap="square" strokeLinejoin="round">
      <path className="brand-stroke brand-stroke--m" pathLength="1" d="M3 40V5L18.5 30 34 5V40"/>
      <path className="brand-stroke brand-stroke--g" pathLength="1" d="M69 13C65 7 61 4 55 4 44 4 38 13 38 23 38 33 44 41 55 41 62 41 68 37 69 33V24H56"/>
    </g>
    {dot&&<rect className="brand-mark__dot" x="73" y="37" width="3.5" height="3.5" fill="currentColor"/>}
  </svg>
}
