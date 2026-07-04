import { setRequestLocale } from "next-intl/server"
import { getTranslations } from "next-intl/server"
import type { Metadata } from "next"

import { Container } from "@/components/common/container"
import { SectionHeader } from "@/components/common/section-header"
import { TechBadge } from "@/components/common/tech-badge"
import { MainLayout } from "@/components/layout/main-layout"
import { AboutProfileHeader } from "@/components/profile/about-profile-header"
import { SkillCategoriesGrid } from "@/components/skills/skill-categories-grid"
import { TechStackGrid } from "@/components/skills/tech-stack-grid"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { routing } from "@/i18n/routing"
import { siteConfig } from "@/lib/constants/site"
import type { Locale } from "@/lib/i18n/locale"
import {
  getExperiences,
  getProfile,
  getSkillCategories,
  getTechStack,
} from "@/lib/services/portfolio"

type PageProps = {
  params: Promise<{ locale: Locale }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "metadata" })
  const title = locale === "pt" ? "Sobre" : "About"

  return {
    title: `${title} | ${siteConfig.name}`,
    description: t("aboutDescription"),
  }
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await getTranslations("about")
  const profile = getProfile(locale)
  const experiences = getExperiences(locale)
  const skillCategories = getSkillCategories(locale)
  const techStack = getTechStack(locale)

  return (
    <MainLayout>
      <Container className="flex flex-col gap-12 py-12 md:py-16">
        <AboutProfileHeader />

        <Separator />

        <div className="flex flex-col gap-4">
          <SectionHeader title={t("myStory")} />
          <p className="max-w-3xl leading-relaxed text-muted-foreground whitespace-pre-line">
            {profile.longBio}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <SectionHeader title={t("mainStack")} />
          <TechStackGrid items={techStack} locale={locale} />
        </div>

        <div className="flex flex-col gap-6">
          <SectionHeader title={t("experience")} />
          <div className="flex flex-col gap-4">
            {experiences.map((exp) => (
              <Card key={exp.id}>
                <CardHeader>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-1">
                      <CardTitle className="text-base">{exp.role}</CardTitle>
                      <p className="text-sm text-primary">{exp.company}</p>
                      <p className="text-xs text-muted-foreground">
                        {exp.location}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <p className="text-sm text-muted-foreground">
                    {exp.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-2 text-sm text-muted-foreground before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-secondary"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <TechBadge key={skill} label={skill} variant="purple" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <SectionHeader title={t("fullSkills")} />
          <SkillCategoriesGrid
            categories={skillCategories}
            locale={locale}
            className="md:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      </Container>
    </MainLayout>
  )
}
