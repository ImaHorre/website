import { cn } from "@/lib/utils"
import { SectionProps } from "@/types/components"

const spacingClasses = {
  sm: "py-section-sm",
  base: "py-section",
  lg: "py-section-lg",
}

const backgroundClasses = {
  white: "bg-white",
  muted: "bg-brand-neutral-50",
  primary: "bg-brand-primary-50",
}

export function Section({
  children,
  spacing = "base",
  backgroundColor = "white",
  id,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        spacingClasses[spacing],
        backgroundClasses[backgroundColor],
        className
      )}
    >
      {children}
    </section>
  )
}
