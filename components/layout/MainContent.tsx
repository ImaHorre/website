"use client"

import { useDesign } from "@/lib/design-context"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export function MainContent({ children }: { children: React.ReactNode }) {
  const { isCurrent } = useDesign()
  const pathname = usePathname()

  // V1 homepage should have no top padding so hero video reaches top
  const shouldHaveTopPadding = !(isCurrent && pathname === "/")

  return (
    <main id="main-content" className={cn(shouldHaveTopPadding && "pt-20")}>
      {children}
    </main>
  )
}