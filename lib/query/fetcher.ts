import type { ApiResponse } from "@/types/portfolio"

export class QueryFetcherError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = "QueryFetcherError"
    this.status = status
  }
}

export async function queryFetcher<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  })

  const json = (await response.json()) as ApiResponse<T> & { error?: string }

  if (!response.ok) {
    throw new QueryFetcherError(
      response.status,
      json.error ?? `Erro ao buscar ${path}`
    )
  }

  return json.data
}
