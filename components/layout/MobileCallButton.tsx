"use client"

import { Phone } from "lucide-react"

export function MobileCallButton() {
  return (
    <a
      href="tel:9861849031"
      className="md:hidden fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-600/30 transition-transform active:scale-95"
      aria-label="Call Now"
    >
      <Phone className="h-6 w-6 animate-pulse" />
    </a>
  )
}
