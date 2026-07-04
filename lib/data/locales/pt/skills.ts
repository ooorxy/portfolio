import type { SkillCategory } from "@/types/portfolio"

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    name: "Linguagens",
    skills: [
      { id: "go", name: "Go", level: "advanced" },
      { id: "php", name: "PHP", level: "advanced" },
      { id: "nodejs", name: "Node.js", level: "expert" },
      { id: "typescript", name: "TypeScript", level: "expert" },
      { id: "javascript", name: "JavaScript", level: "expert" },
      { id: "python", name: "Python", level: "intermediate" },
    ],
  },
  {
    id: "frameworks",
    name: "Frameworks",
    skills: [
      { id: "laravel", name: "Laravel", level: "advanced" },
      { id: "nestjs", name: "NestJS", level: "expert" },
      { id: "react", name: "React", level: "expert" },
      { id: "nextjs", name: "Next.js", level: "expert" },
      { id: "vue", name: "Vue.js", level: "advanced" },
      { id: "gin", name: "Gin", level: "advanced" },
      { id: "express", name: "Express", level: "advanced" },
      { id: "tailwind", name: "Tailwind CSS", level: "advanced" },
      { id: "zod", name: "Zod", level: "advanced" },
      { id: "tanstack-query", name: "TanStack Query", level: "advanced" },
      { id: "leaflet", name: "Leaflet", level: "advanced" },
    ],
  },
  {
    id: "database",
    name: "Banco de Dados",
    skills: [
      { id: "postgres", name: "PostgreSQL", level: "expert" },
      { id: "mysql", name: "MySQL", level: "advanced" },
      { id: "mongodb", name: "MongoDB", level: "advanced" },
      { id: "redis", name: "Redis", level: "advanced" },
    ],
  },
  {
    id: "tools",
    name: "Ferramentas & Infra",
    skills: [
      { id: "docker", name: "Docker", level: "advanced" },
      { id: "kubernetes", name: "Kubernetes", level: "advanced" },
      { id: "terraform", name: "Terraform", level: "advanced" },
      { id: "aws", name: "AWS", level: "advanced" },
      { id: "oci", name: "Oracle Cloud (OCI)", level: "advanced" },
      { id: "rabbitmq", name: "RabbitMQ", level: "advanced" },
      { id: "prometheus", name: "Prometheus", level: "intermediate" },
      { id: "grafana", name: "Grafana", level: "intermediate" },
      { id: "argo", name: "Argo CD", level: "intermediate" },
      { id: "sentry", name: "Sentry", level: "advanced" },
      { id: "git", name: "Git", level: "expert" },
    ],
  },
  {
    id: "architecture",
    name: "Arquitetura & Praticas",
    skills: [
      { id: "iot", name: "IoT & Telemetria", level: "expert" },
      { id: "websocket", name: "WebSockets", level: "advanced" },
      { id: "protobuf", name: "Protocol Buffers", level: "advanced" },
      { id: "clean-arch", name: "Clean Architecture", level: "expert" },
      { id: "clean-code", name: "Clean Code", level: "expert" },
      { id: "unit-tests", name: "Testes Unitarios", level: "advanced" },
      { id: "integration-tests", name: "Testes de Integracao", level: "advanced" },
    ],
  },
]
