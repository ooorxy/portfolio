import { profile } from "@/lib/data/profile"
import type { EnrichedProfile, GitHubProfile, Profile } from "@/types/portfolio"

export function enrichProfile(
  baseProfile: Profile,
  github?: GitHubProfile | null
): EnrichedProfile {
  return {
    ...baseProfile,
    github: github ?? null,
    displayName: github?.name ?? baseProfile.name,
    displayAvatar: github?.avatarUrl ?? baseProfile.avatar,
    displayLocation: github?.location ?? baseProfile.location,
  }
}

export function getLocalEnrichedProfile(): EnrichedProfile {
  return enrichProfile(profile)
}
