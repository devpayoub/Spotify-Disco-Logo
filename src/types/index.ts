export type UploadResponse = {
  success: boolean
  imageUrl?: string
  error?: string
}

export type GenerateResponse = {
  success: boolean
  originalUrl?: string
  generatedUrl?: string
  error?: string
}

export type Generation = {
  id: string
  created_at: string
  original_image_url: string
  generated_image_url?: string
  status: "processing" | "completed" | "failed"
  error?: string
}
