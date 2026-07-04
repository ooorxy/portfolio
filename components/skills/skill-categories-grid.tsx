"use client"

import { TechBadge } from "@/components/common/tech-badge"
import { StaggerChildren, StaggerItem } from "@/components/motion/stagger"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getSortLocale, type Locale } from "@/lib/i18n/locale"
import { cn } from "@/lib/utils"
import type { SkillCategory } from "@/types/portfolio"

interface SkillCategoriesGridProps {
  categories: SkillCategory[]
  locale: Locale
  className?: string
}

function SkillCategoriesGrid({
  categories,
  locale,
  className,
}: SkillCategoriesGridProps) {
  const sortLocale = getSortLocale(locale)

  return (
    <StaggerChildren stagger={0.1} className={cn("grid gap-4", className)}>
      {categories.map((category, index) => (
        <StaggerItem key={category.id} index={index}>
          <Card className="transition-all hover:ring-primary/15">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {[...category.skills]
                  .sort((a, b) => a.name.localeCompare(b.name, sortLocale))
                  .map((skill) => (
                    <TechBadge
                      key={skill.id}
                      label={skill.name}
                      variant="purple"
                    />
                  ))}
              </div>
            </CardContent>
          </Card>
        </StaggerItem>
      ))}
    </StaggerChildren>
  )
}

export { SkillCategoriesGrid }
