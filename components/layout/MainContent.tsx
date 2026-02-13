"use client"

import { cn } from "@/lib/utils"

export function MainContent({ children }: { children: React.ReactNode }) {
  return (
    <main id="main-content">
      {children}
    </main>
  )
}
