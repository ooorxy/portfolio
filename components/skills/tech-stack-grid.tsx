"use client"

import {
  BinaryIcon,
  BlocksIcon,
  CloudCogIcon,
  CloudIcon,
  LayersIcon,
  RadioTowerIcon,
  SparklesIcon,
  TestTubeDiagonalIcon,
  UnplugIcon,
} from "lucide-react"
import type { IconType } from "react-icons"
import {
  SiArgo,
  SiDocker,
  SiExpress,
  SiGit,
  SiGin,
  SiGo,
  SiGrafana,
  SiJavascript,
  SiKubernetes,
  SiLaravel,
  SiLeaflet,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPrometheus,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiReactquery,
  SiRedis,
  SiSentry,
  SiTailwindcss,
  SiTerraform,
  SiTypescript,
  SiVuedotjs,
  SiZod,
} from "react-icons/si"

import { StaggerChildren, StaggerItem } from "@/components/motion/stagger"
import { getSortLocale, type Locale } from "@/lib/i18n/locale"
import { cn } from "@/lib/utils"
import type { TechStackItem } from "@/types/portfolio"

type LucideIconKey =
  | "aws"
  | "oci"
  | "iot"
  | "websocket"
  | "protobuf"
  | "clean-arch"
  | "clean-code"
  | "unit-tests"
  | "integration-tests"

const iconMap: Record<TechStackItem["icon"], IconType | LucideIconKey> = {
  go: SiGo,
  laravel: SiLaravel,
  php: SiPhp,
  typescript: SiTypescript,
  javascript: SiJavascript,
  nodejs: SiNodedotjs,
  express: SiExpress,
  react: SiReact,
  vue: SiVuedotjs,
  nextjs: SiNextdotjs,
  nestjs: SiNestjs,
  gin: SiGin,
  python: SiPython,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  terraform: SiTerraform,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  mongodb: SiMongodb,
  redis: SiRedis,
  tailwind: SiTailwindcss,
  git: SiGit,
  aws: "aws",
  oci: "oci",
  rabbitmq: SiRabbitmq,
  prometheus: SiPrometheus,
  grafana: SiGrafana,
  argo: SiArgo,
  sentry: SiSentry,
  iot: "iot",
  websocket: "websocket",
  protobuf: "protobuf",
  leaflet: SiLeaflet,
  zod: SiZod,
  "tanstack-query": SiReactquery,
  "clean-arch": "clean-arch",
  "clean-code": "clean-code",
  "unit-tests": "unit-tests",
  "integration-tests": "integration-tests",
}

interface TechStackGridProps {
  items: TechStackItem[]
  locale?: Locale
  className?: string
}

function TechStackIcon({
  icon,
  className,
}: {
  icon: TechStackItem["icon"]
  className?: string
}) {
  const iconClass = cn(
    "size-6 text-foreground transition-colors group-hover:text-primary",
    className
  )

  const Icon = iconMap[icon]

  if (Icon === "clean-arch") {
    return <LayersIcon className={iconClass} />
  }

  if (Icon === "clean-code") {
    return <SparklesIcon className={iconClass} />
  }

  if (Icon === "aws") {
    return <CloudIcon className={iconClass} />
  }

  if (Icon === "oci") {
    return <CloudCogIcon className={iconClass} />
  }

  if (Icon === "iot") {
    return <RadioTowerIcon className={iconClass} />
  }

  if (Icon === "websocket") {
    return <UnplugIcon className={iconClass} />
  }

  if (Icon === "protobuf") {
    return <BinaryIcon className={iconClass} />
  }

  if (Icon === "unit-tests") {
    return <TestTubeDiagonalIcon className={iconClass} />
  }

  if (Icon === "integration-tests") {
    return <BlocksIcon className={iconClass} />
  }

  const BrandIcon = Icon as IconType
  return <BrandIcon className={iconClass} />
}

function TechStackGrid({ items, locale = "en", className }: TechStackGridProps) {
  const sortedItems = [...items].sort((a, b) =>
    a.name.localeCompare(b.name, getSortLocale(locale))
  )

  return (
    <StaggerChildren
      stagger={0.04}
      className={cn(
        "grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7",
        className
      )}
    >
      {sortedItems.map((item, index) => (
        <StaggerItem key={item.id} index={index}>
          <div className="group flex h-full flex-col items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 p-2.5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:glow-purple sm:p-3">
            <div className="transition-transform duration-300 group-hover:scale-110">
              <TechStackIcon icon={item.icon} />
            </div>
            <span className="text-center text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
              {item.name}
            </span>
          </div>
        </StaggerItem>
      ))}
    </StaggerChildren>
  )
}

export { TechStackGrid }
