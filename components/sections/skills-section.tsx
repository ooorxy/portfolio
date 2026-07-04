import { getTranslations } from "next-intl/server"

import { Container } from "@/components/common/container"
import { SectionHeader } from "@/components/common/section-header"
import { Section } from "@/components/common/section"
import { FadeIn } from "@/components/motion/fade-in"
import { SkillCategoriesGrid } from "@/components/skills/skill-categories-grid"
import { TechStackGrid } from "@/components/skills/tech-stack-grid"
import { sectionIds } from "@/lib/constants/site"
import { getSkillCategories, getTechStack } from "@/lib/services/portfolio"
import type { Locale } from "@/lib/i18n/locale"

interface SkillsSectionProps {
  locale: Locale
}

async function SkillsSection({ locale }: SkillsSectionProps) {
  const t = await getTranslations({ locale, namespace: "skills" })
  const techStack = getTechStack(locale)
  const skillCategories = getSkillCategories(locale)

  return (
    <Section id={sectionIds.skills} variant="muted">
      <Container className="flex flex-col gap-10">
        <FadeIn className="mx-auto">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <SkillCategoriesGrid
          categories={skillCategories}
          locale={locale}
          className="md:hidden"
        />

        <TechStackGrid
          items={techStack}
          locale={locale}
          className="hidden md:grid"
        />
      </Container>
    </Section>
  )
}

export { SkillsSection }
