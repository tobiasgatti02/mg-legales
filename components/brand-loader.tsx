import { BrandMark } from "./brand-mark"

export function BrandLoader({ compact = false, label = "Cargando" }: { compact?: boolean; label?: string }) {
  return <div className={`route-loading${compact ? " route-loading--compact" : ""}`} role="status" aria-label={label}>
    <div className="route-loading__mark"><BrandMark /></div>
  </div>
}
