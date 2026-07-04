import { getTranslations } from "next-intl/server"

import { Container } from "@/components/common/container"
import { SocialLinks } from "@/components/common/social-links"
import { Separator } from "@/components/ui/separator"
import { Link } from "@/i18n/navigation"
import { getFooterLinks, siteConfig } from "@/lib/constants/site"
import { getSocialLinks } from "@/lib/services/portfolio"

async function SiteFooter() {
  const tNav = await getTranslations("nav")
  const tFooter = await getTranslations("footer")
  const socialLinks = getSocialLinks()
  const footerLinks = getFooterLinks(tNav)

  return (
    <footer className="border-t border-border/60 bg-muted/30">
      <Container>
        <div className="flex flex-col gap-8 py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col gap-3">
              <Link href="/" className="font-heading text-lg font-bold">
                <span className="text-highlight">{siteConfig.name}</span>
              </Link>
              <p className="max-w-sm text-sm text-muted-foreground">
                {tFooter("description")}
              </p>
              <SocialLinks links={socialLinks} />
            </div>

            <nav className="flex flex-col gap-2">
              <p className="text-sm font-medium">{tNav("navigation")}</p>
              <ul className="flex flex-col gap-1">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Separator />

          <p className="text-center text-xs text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} {siteConfig.name}. {tFooter("builtWith")}
          </p>
        </div>
      </Container>
    </footer>
  )
}

export { SiteFooter }
