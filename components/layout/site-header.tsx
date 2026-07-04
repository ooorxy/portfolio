"use client"

import { MenuIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"

import { Container } from "@/components/common/container"
import { LanguageSwitcher } from "@/components/layout/language-switcher"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Link } from "@/i18n/navigation"
import { getNavLinks, siteConfig } from "@/lib/constants/site"
import { cn } from "@/lib/utils"

function SiteHeader() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("nav")
  const navLinks = getNavLinks(t)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-heading text-lg font-bold tracking-tight"
          >
            <span className="text-highlight">{siteConfig.name.split(" ")[0]}</span>
            <span className="text-foreground">.</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <Button
                key={link.href}
                variant="ghost"
                size="sm"
                render={<Link href={link.href} />}
              >
                {link.label}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="md:hidden"
                    aria-label={t("openMenu")}
                  />
                }
              >
                <MenuIcon />
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>{t("menu")}</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2 px-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/about"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    {t("fullAbout")}
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  )
}

export { SiteHeader }
