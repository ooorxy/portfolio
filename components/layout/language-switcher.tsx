"use client"

import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { usePathname, useRouter } from "@/i18n/navigation"
import { locales, type Locale } from "@/lib/i18n/locale"
import { cn } from "@/lib/utils"

function LanguageSwitcher() {
  const t = useTranslations("language")
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()

  function switchLocale(nextLocale: Locale) {
    if (nextLocale === locale) return
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <div
      className="flex items-center rounded-lg border border-border/60 p-0.5"
      role="group"
      aria-label={t("label")}
    >
      {locales.map((item) => (
        <Button
          key={item}
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 px-2 text-xs uppercase",
            locale === item && "bg-muted font-semibold"
          )}
          onClick={() => switchLocale(item)}
        >
          {item}
        </Button>
      ))}
    </div>
  )
}

export { LanguageSwitcher }
