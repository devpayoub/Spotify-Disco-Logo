const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"]
const MAX_SIZE = 10 * 1024 * 1024

export function validateImage(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Invalid file type. Allowed: PNG, JPG, WEBP, SVG"
  }
  if (file.size > MAX_SIZE) {
    return "File too large. Maximum size is 10MB"
  }
  return null
}
