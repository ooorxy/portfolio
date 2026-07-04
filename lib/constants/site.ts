export const siteConfig = {
  name: "Rafael Souza da Silva",
  url: "https://rafael-souza.dev",
  ogImage: "/og-image.png",
} as const

export const sectionIds = {
  hero: "hero",
  about: "about",
  skills: "skills",
  experience: "experience",
  contact: "contact",
} as const

export function getHeroPrimaryCta(t: (key: string) => string) {
  return { href: `/#${sectionIds.skills}`, label: t("viewSkills") }
}

export function getNavLinks(t: (key: string) => string) {
  return [
    { href: "/#about", label: t("about") },
    { href: "/#skills", label: t("skills") },
    { href: "/#experience", label: t("experience") },
    { href: "/#contact", label: t("contact") },
  ]
}

export function getFooterLinks(t: (key: string) => string) {
  return [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
  ]
}
