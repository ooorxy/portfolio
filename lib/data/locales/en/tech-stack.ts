import type { TechStackItem } from "@/types/portfolio"
import { techStackBase } from "@/lib/data/tech-stack-base"

const labels: Record<string, string> = {
  "unit-tests": "Unit Tests",
  "integration-tests": "Integration Tests",
}

export function getTechStackItems(): TechStackItem[] {
  return techStackBase.map((item) => ({
    ...item,
    name: labels[item.id] ?? item.name,
  }))
}
