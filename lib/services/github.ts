import { githubConfig } from "@/lib/constants/github"
import type { GitHubProfile } from "@/types/portfolio"

interface GitHubApiUser {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  location: string | null
  company: string | null
  public_repos: number
  followers: number
  following: number
}

function mapGitHubUser(data: GitHubApiUser): GitHubProfile {
  return {
    username: data.login,
    name: data.name,
    avatarUrl: data.avatar_url,
    profileUrl: data.html_url,
    bio: data.bio,
    location: data.location,
    company: data.company,
    publicRepos: data.public_repos,
    followers: data.followers,
    following: data.following,
  }
}

/**
 * Fetch server-side exclusivo para Route Handlers (`/api/github`).
 * No client, utilize TanStack Query via `useGitHubProfile()`.
 */
export async function fetchGitHubProfile(
  username = githubConfig.username
): Promise<GitHubProfile | null> {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`, {
      next: { revalidate: githubConfig.revalidateSeconds },
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-app",
      },
    })

    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as GitHubApiUser
    return mapGitHubUser(data)
  } catch {
    return null
  }
}
