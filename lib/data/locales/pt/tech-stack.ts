import type { TechStackItem } from "@/types/portfolio"
import { techStackBase } from "@/lib/data/tech-stack-base"

const labels: Record<string, string> = {
  "unit-tests": "Testes Unit.",
  "integration-tests": "Testes Integr.",
}

export function getTechStackItems(): TechStackItem[] {
  return techStackBase.map((item) => ({
    ...item,
    name: labels[item.id] ?? item.name,
  }))
}
