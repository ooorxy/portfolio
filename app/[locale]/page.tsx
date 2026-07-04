import { setRequestLocale } from "next-intl/server"

import { MainLayout } from "@/components/layout/main-layout"
import { AboutSection } from "@/components/sections/about-section"
import { ContactSection } from "@/components/sections/contact-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { HeroSection } from "@/components/sections/hero-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { routing } from "@/i18n/routing"
import { getProfile } from "@/lib/services/portfolio"
import type { Locale } from "@/lib/i18n/locale"

type PageProps = {
  params: Promise<{ locale: Locale }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const profile = getProfile(locale)

  return (
    <MainLayout>
      <HeroSection />
      <AboutSection locale={locale} />
      <SkillsSection locale={locale} />
      <ExperienceSection locale={locale} />
      <ContactSection profile={profile} />
    </MainLayout>
  )
}
