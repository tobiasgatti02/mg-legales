"use client"

import { forwardRef, type ComponentPropsWithoutRef } from "react"
import { trackWhatsAppClick } from "@/lib/whatsapp-tracking"

export const WhatsAppLink = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<"a">>(
  function WhatsAppLink({ onClick, ...props }, ref) {
    return (
      <a
        {...props}
        ref={ref}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) trackWhatsAppClick("link")
        }}
      />
    )
  },
)
