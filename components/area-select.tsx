"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { Check, ChevronDown } from "lucide-react"

/** The form's area picker in the site's own language: it opens in place like
 *  an accordion and the areas surface one after another. It is a listbox with
 *  full keyboard support, and a real (visually hidden) required input carries
 *  the value, so the browser's validation and FormData keep working. */
export function AreaSelect({ name, label, options, placeholder = "Elegí un área" }: { name: string; label: string; options: string[]; placeholder?: string }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const typed = useRef({ text: "", at: 0 })

  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [open])

  useEffect(() => { if (open) list.current?.focus({ preventScroll: true }) }, [open])

  function show() {
    const index = options.indexOf(value)
    setActive(index >= 0 ? index : 0)
    setOpen(true)
  }
  function choose(index: number) {
    setValue(options[index]); setOpen(false)
    trigger.current?.focus({ preventScroll: true })
  }

  function onTriggerKey(event: KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) { event.preventDefault(); show() }
  }
  function onListKey(event: KeyboardEvent) {
    const last = options.length - 1
    const keys: Record<string, () => void> = {
      ArrowDown: () => setActive(index => Math.min(last, index + 1)),
      ArrowUp: () => setActive(index => Math.max(0, index - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => { setOpen(false); trigger.current?.focus({ preventScroll: true }) },
      Tab: () => setOpen(false),
    }
    if (keys[event.key]) { if (event.key !== "Tab") event.preventDefault(); keys[event.key](); return }
    if (event.key.length === 1) {
      const now = Date.now()
      typed.current = { text: (now - typed.current.at > 600 ? "" : typed.current.text) + event.key.toLowerCase(), at: now }
      const match = options.findIndex(option => option.toLowerCase().startsWith(typed.current.text))
      if (match >= 0) setActive(match)
    }
  }

  const listId = `${id}-list`
  return <div className={`area-select form-wide${open ? " is-open" : ""}`} ref={root}>
    <span className="area-select__label" id={`${id}-label`}>{label}</span>
    <button type="button" ref={trigger} className="area-select__trigger" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
      aria-labelledby={`${id}-label ${id}-value`} onClick={() => open ? setOpen(false) : show()} onKeyDown={onTriggerKey}>
      <span id={`${id}-value`} className={value ? "" : "is-placeholder"}>{value || placeholder}</span>
      <ChevronDown size={18} strokeWidth={1.5} aria-hidden="true" />
    </button>
    <input className="area-select__native" name={name} value={value} required tabIndex={-1} aria-hidden="true"
      onChange={() => undefined} onInvalid={() => trigger.current?.focus()} />
    <div className="area-select__panel" inert={!open}>
      <div>
        <ul id={listId} ref={list} role="listbox" aria-labelledby={`${id}-label`} tabIndex={-1}
          aria-activedescendant={open ? `${id}-option-${active}` : undefined} onKeyDown={onListKey}>
          {options.map((option, index) => <li key={option} id={`${id}-option-${index}`} role="option" aria-selected={option === value}
            data-active={index === active || undefined} style={{ "--i": index } as React.CSSProperties}
            onPointerEnter={() => setActive(index)} onClick={() => choose(index)}>
            <span className="area-select__num">{String(index + 1).padStart(2, "0")}</span>
            <span>{option}</span>
            {option === value && <Check size={16} strokeWidth={1.6} aria-hidden="true" />}
          </li>)}
        </ul>
      </div>
    </div>
  </div>
}
