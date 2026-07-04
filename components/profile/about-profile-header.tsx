"use client"

import { useLocale } from "next-intl"

import { GitHubProfileLink } from "@/components/common/github-profile-link"
import { HighlightText } from "@/components/common/highlight-text"
import { ProfileAvatar } from "@/components/common/profile-avatar"
import { useGitHubProfile } from "@/hooks/queries/use-github-profile"
import { getProfile } from "@/lib/services/portfolio"
import type { Locale } from "@/lib/i18n/locale"
import { enrichProfile } from "@/lib/utils/profile"
import { cn } from "@/lib/utils"

interface AboutProfileHeaderProps {
  className?: string
}

function AboutProfileHeader({ className }: AboutProfileHeaderProps) {
  const locale = useLocale() as Locale
  const localProfile = getProfile(locale)
  const { data: github } = useGitHubProfile()
  const profile = enrichProfile(localProfile, github)

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-6 text-center md:flex-row md:text-left",
        className
      )}
    >
      <div className="flex flex-col items-center gap-3 md:items-start">
        <ProfileAvatar
          profile={profile}
          className="size-28"
          fallbackClassName="text-3xl"
        />
        {profile.github ? (
          <GitHubProfileLink github={profile.github} />
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold md:text-4xl">
          <HighlightText as="span">{profile.displayName}</HighlightText>
        </h1>
        <p className="text-lg text-primary">{profile.title}</p>
        <p className="text-muted-foreground">{profile.displayLocation}</p>
      </div>
    </div>
  )
}

export { AboutProfileHeader }
