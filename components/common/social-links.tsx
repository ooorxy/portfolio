"use client"

import {
  AtSignIcon,
  BriefcaseIcon,
  Code2Icon,
  GlobeIcon,
  MailIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import type { SocialLink } from "@/types/portfolio"

const iconMap = {
  github: Code2Icon,
  linkedin: BriefcaseIcon,
  twitter: AtSignIcon,
  mail: MailIcon,
  globe: GlobeIcon,
} as const

interface SocialLinksProps {
  links: SocialLink[]
  variant?: "icons" | "buttons"
  className?: string
}

function SocialLinks({
  links,
  variant = "icons",
  className,
}: SocialLinksProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((link) => {
        const Icon = iconMap[link.icon]

        if (variant === "buttons") {
          return (
            <Button key={link.id} variant="outline" size="sm" render={<a href={link.url} target="_blank" rel="noopener noreferrer" />}>
              <Icon data-icon="inline-start" />
              {link.label}
            </Button>
          )
        }

        return (
          <Tooltip key={link.id}>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  render={
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                    />
                  }
                />
              }
            >
              <Icon />
            </TooltipTrigger>
            <TooltipContent>{link.label}</TooltipContent>
          </Tooltip>
        )
      })}
    </div>
  )
}

export { SocialLinks }
