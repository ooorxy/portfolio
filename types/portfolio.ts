export interface GitHubProfile {
  username: string
  name: string | null
  avatarUrl: string
  profileUrl: string
  bio: string | null
  location: string | null
  company: string | null
  publicRepos: number
  followers: number
  following: number
}

export interface Profile {
  name: string
  title: string
  tagline: string
  bio: string
  longBio: string
  avatar: string
  location: string
  email: string
  availableForWork: boolean
}

export interface EnrichedProfile extends Profile {
  github: GitHubProfile | null
  displayName: string
  displayAvatar: string
  displayLocation: string
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: "github" | "linkedin" | "twitter" | "mail" | "globe"
}

export interface SkillCategory {
  id: string
  name: string
  skills: Skill[]
}

export interface Skill {
  id: string
  name: string
  level: "beginner" | "intermediate" | "advanced" | "expert"
}

export interface TechStackItem {
  id: string
  name: string
  icon:
    | "go"
    | "laravel"
    | "php"
    | "typescript"
    | "javascript"
    | "nodejs"
    | "react"
    | "vue"
    | "nextjs"
    | "nestjs"
    | "gin"
    | "express"
    | "python"
    | "docker"
    | "postgresql"
    | "mysql"
    | "mongodb"
    | "redis"
    | "tailwind"
    | "git"
    | "aws"
    | "oci"
    | "rabbitmq"
    | "kubernetes"
    | "terraform"
    | "prometheus"
    | "grafana"
    | "argo"
    | "iot"
    | "websocket"
    | "leaflet"
    | "zod"
    | "tanstack-query"
    | "sentry"
    | "protobuf"
    | "clean-arch"
    | "clean-code"
    | "unit-tests"
    | "integration-tests"
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  description: string
  highlights: string[]
  skills: string[]
  current: boolean
}

export interface ApiResponse<T> {
  data: T
  success: boolean
}
