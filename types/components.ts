import { ReactNode } from "react"

export interface ContainerProps {
  children: ReactNode
  size?: "narrow" | "medium" | "wide" | "full"
  className?: string
}

export interface SectionProps {
  children: ReactNode
  spacing?: "sm" | "base" | "lg"
  backgroundColor?: "white" | "muted" | "primary"
  id?: string
  className?: string
}
