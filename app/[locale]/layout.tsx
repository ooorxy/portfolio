import { NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { notFound } from "next/navigation"
import { hasLocale } from "next-intl"
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"

import { routing } from "@/i18n/routing"
import { siteConfig } from "@/lib/constants/site"

type LayoutProps = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "metadata" })

  return {
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description: t("siteDescription"),
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: siteConfig.name,
      description: t("siteDescription"),
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.name,
      description: t("siteDescription"),
    },
    alternates: {
      languages: {
        en: "/",
        pt: "/pt",
      },
    },
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
  )
}
