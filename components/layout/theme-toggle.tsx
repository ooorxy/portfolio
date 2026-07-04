"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const t = useTranslations("theme")

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label={t("toggle")}
          />
        }
      >
        <SunIcon className="hidden dark:block" />
        <MoonIcon className="block dark:hidden" />
      </TooltipTrigger>
      <TooltipContent>{t("toggleHint")}</TooltipContent>
    </Tooltip>
  )
}

export { ThemeToggle }
