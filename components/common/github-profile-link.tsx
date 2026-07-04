import { Code2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import type { GitHubProfile } from "@/types/portfolio"

interface GitHubProfileLinkProps {
  github: GitHubProfile
  className?: string
}

function GitHubProfileLink({ github, className }: GitHubProfileLinkProps) {
  return (
    <a
      href={github.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary",
        className
      )}
    >
      <Code2Icon />
      <span>@{github.username}</span>
    </a>
  )
}

export { GitHubProfileLink }
