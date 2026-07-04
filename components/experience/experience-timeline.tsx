"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useTranslations } from "next-intl"

import { TechBadge } from "@/components/common/tech-badge"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { Experience } from "@/types/portfolio"

interface ExperienceTimelineProps {
  experiences: Experience[]
}

import { motionEase, motionViewport } from "@/lib/motion/config"

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: index * 0.12,
      ease: motionEase,
    },
  }),
}

const dotVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: (index: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.35,
      delay: index * 0.12 + 0.1,
      ease: motionEase,
    },
  }),
}

function ExperienceTimelineItem({
  experience,
  index,
  isLast,
  reducedMotion,
}: {
  experience: Experience
  index: number
  isLast: boolean
  reducedMotion: boolean
}) {
  const t = useTranslations("experience")

  return (
    <motion.li
      className="relative flex gap-6 md:gap-8"
      custom={index}
      initial={reducedMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={itemVariants}
    >
      <div className="relative flex flex-col items-center">
        <motion.span
          custom={index}
          initial={reducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={dotVariants}
          className={cn(
            "relative z-10 mt-6 flex size-4 shrink-0 items-center justify-center rounded-full border-2 bg-background",
            experience.current
              ? "border-secondary shadow-[0_0_12px_var(--color-secondary)]"
              : "border-primary/60"
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              experience.current ? "bg-secondary" : "bg-primary"
            )}
          />
          {experience.current && !reducedMotion ? (
            <span className="absolute inset-0 animate-ping rounded-full bg-secondary/40" />
          ) : null}
        </motion.span>

        {!isLast ? (
          <motion.span
            className="absolute top-10 bottom-0 w-px origin-top bg-gradient-to-b from-border via-primary/30 to-border"
            initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.6,
              delay: index * 0.12 + 0.2,
              ease: motionEase,
            }}
          />
        ) : null}
      </div>

      <Card
        className={cn(
          "mb-8 flex-1 transition-all hover:ring-primary/20",
          experience.current && "hover:glow-green ring-secondary/20"
        )}
      >
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-lg">{experience.role}</CardTitle>
              <p className="text-sm font-medium text-primary">
                {experience.company}
              </p>
              <p className="text-xs text-muted-foreground">
                {experience.location}
              </p>
            </div>
            <div className="flex items-center gap-2 sm:flex-col sm:items-end">
              {experience.current ? (
                <Badge
                  variant="outline"
                  className="border-secondary/40 bg-secondary/10 text-secondary"
                >
                  {t("current")}
                </Badge>
              ) : null}
              <span className="text-sm text-muted-foreground">
                {experience.period}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-muted-foreground">{experience.description}</p>
          <ul className="flex flex-col gap-2">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2 text-sm text-muted-foreground before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-secondary"
              >
                {highlight}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {experience.skills.map((skill) => (
              <TechBadge key={skill} label={skill} variant="purple" />
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.li>
  )
}

function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const reducedMotion = useReducedMotion()

  return (
    <ol className="relative mx-auto max-w-4xl">
      {experiences.map((experience, index) => (
        <ExperienceTimelineItem
          key={experience.id}
          experience={experience}
          index={index}
          isLast={index === experiences.length - 1}
          reducedMotion={reducedMotion ?? false}
        />
      ))}
    </ol>
  )
}

export { ExperienceTimeline }
