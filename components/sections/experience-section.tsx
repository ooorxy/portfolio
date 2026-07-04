import { getTranslations } from "next-intl/server"

import { Container } from "@/components/common/container"
import { SectionHeader } from "@/components/common/section-header"
import { Section } from "@/components/common/section"
import { ExperienceTimeline } from "@/components/experience/experience-timeline"
import { FadeIn } from "@/components/motion/fade-in"
import { sectionIds } from "@/lib/constants/site"
import { getExperiences } from "@/lib/services/portfolio"
import type { Locale } from "@/lib/i18n/locale"

interface ExperienceSectionProps {
  locale: Locale
}

async function ExperienceSection({ locale }: ExperienceSectionProps) {
  const t = await getTranslations({ locale, namespace: "experience" })
  const experiences = getExperiences(locale)

  return (
    <Section id={sectionIds.experience} variant="muted">
      <Container className="flex flex-col gap-10">
        <FadeIn>
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </FadeIn>

        <ExperienceTimeline experiences={experiences} />
      </Container>
    </Section>
  )
}

export { ExperienceSection }
