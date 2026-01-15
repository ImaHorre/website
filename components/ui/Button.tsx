import { cn } from "@/lib/utils"
import { forwardRef } from "react"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline"
  size?: "sm" | "md" | "lg"
  children: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = cn(
      "inline-flex items-center justify-center font-semibold rounded-lg",
      "transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
      "disabled:opacity-50 disabled:cursor-not-allowed"
    )

    const variants = {
      primary: "bg-brand-primary-500 text-white hover:bg-brand-primary-600 focus:ring-brand-primary-500 shadow-lg hover:shadow-xl hover:scale-105",
      secondary: "bg-white text-brand-primary-600 border-2 border-brand-primary-500 hover:bg-brand-primary-50 focus:ring-brand-primary-500 hover:scale-105",
      outline: "border-2 border-brand-neutral-300 text-brand-neutral-700 hover:border-brand-primary-500 hover:text-brand-primary-600 focus:ring-brand-primary-500"
    }

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg"
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"