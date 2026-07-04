import { cn } from "@/lib/utils"

interface HighlightTextProps {
  children: React.ReactNode
  className?: string
  as?: "span" | "h1" | "h2" | "p"
}

function HighlightText({
  as: Component = "span",
  className,
  children,
}: HighlightTextProps) {
  return (
    <Component className={cn("text-highlight", className)}>{children}</Component>
  )
}

export { HighlightText }
