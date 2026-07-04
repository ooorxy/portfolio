import {
  getLocalizedExperiences,
  getLocalizedProfile,
  getLocalizedSkillCategories,
  getLocalizedTechStack,
} from "@/lib/data/locales"
import { socialLinks } from "@/lib/data/social"
import { defaultLocale, type Locale } from "@/lib/i18n/locale"

function resolveLocale(locale?: Locale) {
  return locale ?? defaultLocale
}

export function getProfile(locale?: Locale) {
  return getLocalizedProfile(resolveLocale(locale))
}

export function getSocialLinks() {
  return socialLinks
}

export function getSkillCategories(locale?: Locale) {
  return getLocalizedSkillCategories(resolveLocale(locale))
}

export function getTechStack(locale?: Locale) {
  return getLocalizedTechStack(resolveLocale(locale))
}

export function getExperiences(locale?: Locale) {
  return getLocalizedExperiences(resolveLocale(locale))
}
