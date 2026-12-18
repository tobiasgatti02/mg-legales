import { ArrowUpRight } from "lucide-react"
import { WhatsAppForm } from "@/components/whatsapp-form"
import { contact } from "@/lib/content"

const areaOptions = ["Amparos de Salud", "Sucesiones", "Accidentes de Trabajo", "Familia", "Otro"]

type Props = {
  intro: string
  phone?: string
  area?: string
  extraField?: { name: string; label: string; required?: boolean }
}

export function ConsultForm({ intro, phone = contact.whatsapp, area, extraField }: Props) {
  return <WhatsAppForm className="consult-form" phoneNumber={phone} intro={intro}
    fieldLabels={{ nombre: "Nombre", telefono: "Teléfono / WhatsApp", area: "Área de consulta", descripcion: "Consulta", ...(extraField ? { [extraField.name]: extraField.label } : {}) }}>
    <label>Nombre<input name="nombre" required autoComplete="name" /></label>
    <label>Teléfono / WhatsApp<input name="telefono" type="tel" required autoComplete="tel" inputMode="tel" /></label>
    {area ? <input type="hidden" name="area" value={area} /> :
      <label className="form-wide">Área de consulta<select name="area" defaultValue="" required><option value="" disabled>Elegí un área</option>{areaOptions.map(option => <option key={option}>{option}</option>)}</select></label>}
    {extraField && <label className="form-wide">{extraField.label}<input name={extraField.name} required={extraField.required} /></label>}
    <label className="form-wide">Breve descripción<textarea name="descripcion" rows={4} required /></label>
    <p className="form-wide editorial-note">Al enviar se abre WhatsApp con tu mensaje listo. Los datos no se guardan en este sitio.</p>
    <button className="primary-link form-wide" type="submit"><span>Enviar consulta por WhatsApp</span><ArrowUpRight size={18} /></button>
  </WhatsAppForm>
}
