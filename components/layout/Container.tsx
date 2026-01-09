import { cn } from "@/lib/utils"
import { ContainerProps } from "@/types/components"

const sizeClasses = {
  narrow: "max-w-3xl",
  medium: "max-w-5xl",
  wide: "max-w-7xl",
  full: "max-w-[1440px]",
}

export function Container({
  children,
  size = "full",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </div>
  )
}
