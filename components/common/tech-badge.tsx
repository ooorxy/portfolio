import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface TechBadgeProps {
  label: string
  variant?: "default" | "purple" | "green"
  className?: string
}

const variantClasses = {
  default: "",
  purple:
    "border-primary/30 bg-primary/10 text-primary dark:border-primary/40 dark:bg-primary/15",
  green:
    "border-secondary/30 bg-secondary/10 text-secondary dark:border-secondary/40 dark:bg-secondary/15",
} as const

function TechBadge({ label, variant = "default", className }: TechBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("font-normal", variantClasses[variant], className)}
    >
      {label}
    </Badge>
  )
}

export { TechBadge }
