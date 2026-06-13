import { NextRequest } from "next/server"
import { uploadOriginalLogo } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return Response.json(
        { success: false, error: "No file provided" },
        { status: 400 }
      )
    }

    const allowedTypes = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"]
    if (!allowedTypes.includes(file.type)) {
      return Response.json(
        { success: false, error: "Invalid file type. Allowed: PNG, JPG, WEBP, SVG" },
        { status: 400 }
      )
    }

    if (file.size > 10 * 1024 * 1024) {
      return Response.json(
        { success: false, error: "File too large. Maximum size is 10MB" },
        { status: 400 }
      )
    }

    const userId = "anonymous"
    const { publicUrl } = await uploadOriginalLogo(file, userId)

    return Response.json({ success: true, imageUrl: publicUrl })
  } catch (err) {
    return Response.json(
      { success: false, error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    )
  }
}
