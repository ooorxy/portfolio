import { queryOptions, useQuery } from "@tanstack/react-query"

import { githubConfig } from "@/lib/constants/github"
import { queryFetcher } from "@/lib/query/fetcher"
import { queryKeys } from "@/lib/query/keys"
import type { GitHubProfile } from "@/types/portfolio"

export function githubProfileQueryOptions(username = githubConfig.username) {
  return queryOptions({
    queryKey: queryKeys.github.profile(username),
    queryFn: () => queryFetcher<GitHubProfile>("/api/github"),
    staleTime: githubConfig.revalidateSeconds * 1000,
    retry: false,
  })
}

export function useGitHubProfile(username = githubConfig.username) {
  return useQuery(githubProfileQueryOptions(username))
}
