import type { QueryClientConfig } from "@tanstack/react-query"

import { githubConfig } from "@/lib/constants/github"

const staleTime = githubConfig.revalidateSeconds * 1000

export const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      staleTime,
      gcTime: staleTime * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
}
