import { cn } from "@/lib/utils"

interface SectionProps extends React.ComponentProps<"section"> {
  variant?: "default" | "muted" | "accent"
}

const variantClasses = {
  default: "",
  muted: "bg-muted/40",
  accent: "bg-muted/40",
} as const

function Section({
  className,
  variant = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-16 md:py-24", variantClasses[variant], className)}
      {...props}
    />
  )
}

export { Section }
