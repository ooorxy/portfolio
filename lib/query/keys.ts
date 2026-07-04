export const queryKeys = {
  github: {
    all: ["github"] as const,
    profile: (username?: string) =>
      [...queryKeys.github.all, "profile", username] as const,
  },
  profile: {
    all: ["profile"] as const,
    detail: () => [...queryKeys.profile.all, "detail"] as const,
  },
} as const
