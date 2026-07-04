import type { Locale } from "@/lib/i18n/locale"

import * as en from "./en/profile"
import * as pt from "./pt/profile"
import * as enExperience from "./en/experience"
import * as ptExperience from "./pt/experience"
import * as enSkills from "./en/skills"
import * as ptSkills from "./pt/skills"
import { getTechStackItems as getEnTechStack } from "./en/tech-stack"
import { getTechStackItems as getPtTechStack } from "./pt/tech-stack"

const profileByLocale = { en: en.profile, pt: pt.profile }
const experienceByLocale = { en: enExperience.experiences, pt: ptExperience.experiences }
const skillsByLocale = { en: enSkills.skillCategories, pt: ptSkills.skillCategories }
const techStackByLocale = { en: getEnTechStack, pt: getPtTechStack }

export function getLocalizedProfile(locale: Locale) {
  return profileByLocale[locale]
}

export function getLocalizedExperiences(locale: Locale) {
  return experienceByLocale[locale]
}

export function getLocalizedSkillCategories(locale: Locale) {
  return skillsByLocale[locale]
}

export function getLocalizedTechStack(locale: Locale) {
  return techStackByLocale[locale]()
}
