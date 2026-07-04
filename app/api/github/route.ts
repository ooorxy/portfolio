import { NextResponse } from "next/server"

import { fetchGitHubProfile } from "@/lib/services/github"

export async function GET() {
  const data = await fetchGitHubProfile()

  if (!data) {
    return NextResponse.json(
      { success: false, error: "Perfil GitHub nao encontrado" },
      { status: 404 }
    )
  }

  return NextResponse.json({ success: true, data })
}
