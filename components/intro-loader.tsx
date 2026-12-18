import { BrandMark } from "@/components/brand-mark"

/** First-visit intro: the MG monogram writes itself stroke by stroke (the same
 *  motion as the logo on hover), then the screen lifts. It runs once per
 *  session; the inline script marks repeat views and reduced motion before the
 *  overlay paints, so they never see it. Pure CSS, so it also clears without JS. */
const decide = `try{var d=document.documentElement;if(location.pathname.indexOf("/admin")===0||sessionStorage.getItem("mg-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("intro-seen");else sessionStorage.setItem("mg-intro","1")}catch(e){document.documentElement.classList.add("intro-seen")}`

export function IntroLoader() {
  return <>
    <script dangerouslySetInnerHTML={{ __html: decide }} />
    <div className="intro" aria-hidden="true"><div className="intro__mark"><BrandMark /></div></div>
  </>
}
