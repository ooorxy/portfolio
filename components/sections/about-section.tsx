import { ArrowRightIcon } from "lucide-react"
import { getTranslations } from "next-intl/server"

import { Container } from "@/components/common/container"
import { SectionHeader } from "@/components/common/section-header"
import { Section } from "@/components/common/section"
import { ParticleNetwork } from "@/components/effects/particle-network"
import { FadeIn } from "@/components/motion/fade-in"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { sectionIds } from "@/lib/constants/site"
import { getProfile } from "@/lib/services/portfolio"
import type { Locale } from "@/lib/i18n/locale"

interface AboutSectionProps {
  locale: Locale
}

async function AboutSection({ locale }: AboutSectionProps) {
  const t = await getTranslations({ locale, namespace: "about" })
  const profile = getProfile(locale)

  return (
    <Section
      id={sectionIds.about}
      variant="muted"
      className="relative overflow-hidden"
    >
      <ParticleNetwork />

      <Container className="relative z-10 flex max-w-3xl flex-col gap-6">
        <FadeIn>
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={profile.bio}
          />
        </FadeIn>
        <FadeIn delay={0.12}>
          <Button
            variant="outline"
            render={<Link href="/about" />}
            className="w-fit"
          >
            {t("readMore")}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </FadeIn>
      </Container>
    </Section>
  )
}

export { AboutSection }
