import { BrandMark } from "@/components/brand-mark"

export default function Loading() {
  return <div className="route-loading" role="status" aria-label="Cargando">
    <div className="route-loading__mark"><BrandMark /></div>
  </div>
}
