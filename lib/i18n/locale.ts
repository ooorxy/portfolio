import { routing, type Locale } from "@/i18n/routing"

export type { Locale }

export const locales = routing.locales
export const defaultLocale = routing.defaultLocale

export function getDateLocale(locale: Locale) {
  return locale === "pt" ? "pt-BR" : "en-US"
}

export function getSortLocale(locale: Locale) {
  return locale === "pt" ? "pt-BR" : "en"
}
