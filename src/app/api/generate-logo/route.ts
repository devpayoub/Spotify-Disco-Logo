import { NextRequest } from "next/server"
import { uploadGeneratedLogo } from "@/lib/supabase"
import { generateSpotifyLogo } from "@/lib/openai"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { imageUrl } = body as { imageUrl?: string }

    if (!imageUrl) {
      return Response.json(
        { success: false, error: "No image URL provided" },
        { status: 400 }
      )
    }

    const generatedBuffer = await generateSpotifyLogo(imageUrl)

    const userId = "anonymous"
    const { publicUrl } = await uploadGeneratedLogo(generatedBuffer, userId)

    return Response.json({
      success: true,
      originalUrl: imageUrl,
      generatedUrl: publicUrl,
    })
  } catch (err) {
    return Response.json(
      { success: false, error: err instanceof Error ? err.message : "Generation failed" },
      { status: 500 }
    )
  }
}
