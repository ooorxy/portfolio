"use client"

import {
  ArrowDownIcon,
  MapPinIcon,
  SparklesIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Container } from "@/components/common/container"
import { GitHubProfileLink } from "@/components/common/github-profile-link"
import { HighlightText } from "@/components/common/highlight-text"
import { ProfileAvatar } from "@/components/common/profile-avatar"
import { SocialLinks } from "@/components/common/social-links"
import { Section } from "@/components/common/section"
import { HeroStagger, HeroStaggerItem } from "@/components/motion/stagger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { useGitHubProfile } from "@/hooks/queries/use-github-profile"
import { getHeroPrimaryCta, sectionIds } from "@/lib/constants/site"
import { getProfile, getSocialLinks } from "@/lib/services/portfolio"
import type { Locale } from "@/lib/i18n/locale"
import { enrichProfile } from "@/lib/utils/profile"

function HeroSection() {
  const locale = useLocale() as Locale
  const t = useTranslations("hero")
  const localProfile = getProfile(locale)
  const socialLinks = getSocialLinks()
  const { data: github } = useGitHubProfile()
  const profile = enrichProfile(localProfile, github)
  const heroPrimaryCta = getHeroPrimaryCta(t)

  return (
    <Section
      id={sectionIds.hero}
      className="relative overflow-hidden pb-20 pt-12 md:pt-20"
    >
      <div className="pointer-events-none absolute -top-24 right-0 size-96 animate-float rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 size-72 animate-float-delayed rounded-full bg-secondary/10 blur-3xl" />

      <Container className="relative">
        <HeroStagger className="flex flex-col items-center gap-10 text-center md:gap-12">
          <HeroStaggerItem className="flex flex-col items-center gap-3">
            <ProfileAvatar profile={profile} className="size-24" />
            {profile.github ? (
              <GitHubProfileLink github={profile.github} />
            ) : null}
          </HeroStaggerItem>

          {profile.availableForWork ? (
            <HeroStaggerItem>
              <Badge variant="secondary" className="gap-1.5">
                <SparklesIcon data-icon="inline-start" />
                {t("availableForWork")}
              </Badge>
            </HeroStaggerItem>
          ) : null}

          <HeroStaggerItem className="flex max-w-3xl flex-col gap-4">
            <p className="text-sm font-medium tracking-wider text-secondary uppercase">
              {profile.title}
            </p>
            <h1 className="font-heading text-4xl font-bold tracking-tight md:text-6xl">
              {t("greeting")}{" "}
              <HighlightText as="span">{profile.displayName}</HighlightText>
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              {profile.tagline}
            </p>
            {profile.github?.bio ? (
              <p className="text-sm text-muted-foreground/90">
                {profile.github.bio}
              </p>
            ) : null}
          </HeroStaggerItem>

          <HeroStaggerItem className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPinIcon />
            {profile.displayLocation}
          </HeroStaggerItem>

          <HeroStaggerItem className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" render={<Link href={heroPrimaryCta.href} />}>
              {heroPrimaryCta.label}
              <ArrowDownIcon data-icon="inline-end" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              render={<Link href={`/#${sectionIds.contact}`} />}
            >
              {t("contact")}
            </Button>
          </HeroStaggerItem>

          <HeroStaggerItem>
            <SocialLinks links={socialLinks} className="justify-center" />
          </HeroStaggerItem>
        </HeroStagger>
      </Container>
    </Section>
  )
}

export { HeroSection }
