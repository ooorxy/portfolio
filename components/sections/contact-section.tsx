"use client"

import { CopyIcon, MailIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"

import { Container } from "@/components/common/container"
import { SectionHeader } from "@/components/common/section-header"
import { Section } from "@/components/common/section"
import { FadeIn } from "@/components/motion/fade-in"
import { SocialLinks } from "@/components/common/social-links"
import { Button } from "@/components/ui/button"
import { sectionIds } from "@/lib/constants/site"
import { getSocialLinks } from "@/lib/services/portfolio"
import type { EnrichedProfile, Profile } from "@/types/portfolio"

interface ContactSectionProps {
  profile: Profile | EnrichedProfile
}

function ContactSection({ profile }: ContactSectionProps) {
  const t = useTranslations("contact")
  const socialLinks = getSocialLinks().filter(
    (link) => link.id === "github" || link.id === "linkedin"
  )

  function copyEmail() {
    navigator.clipboard.writeText(profile.email)
    toast.success(t("copied"))
  }

  return (
    <Section id={sectionIds.contact} variant="muted">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <FadeIn>
            <SectionHeader
              eyebrow={t("eyebrow")}
              title={t("title")}
              description={t("description")}
            />
          </FadeIn>

          <FadeIn delay={0.1} className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-3">
              <SocialLinks links={socialLinks} variant="buttons" />
            </div>

            <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <MailIcon className="text-primary" />
              </div>
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-xs text-muted-foreground">{t("email")}</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {profile.email}
                </a>
              </div>
              <Button variant="outline" size="sm" onClick={copyEmail}>
                <CopyIcon data-icon="inline-start" />
                {t("copy")}
              </Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  )
}

export { ContactSection }
