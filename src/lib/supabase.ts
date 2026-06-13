import { createClient } from "@supabase/supabase-js"

function getSupabase() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Missing Supabase environment variables")
  }

  return createClient(supabaseUrl, supabaseAnonKey)
}

function getSupabaseAdmin() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing Supabase admin environment variables")
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  })
}

export async function uploadOriginalLogo(file: File, userId: string) {
  const supabase = getSupabaseAdmin()
  const ext = file.name.split(".").pop()
  const path = `${userId}/${crypto.randomUUID()}.${ext}`

  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  const { error } = await supabase.storage
    .from("original-logos")
    .upload(path, buffer, { contentType: file.type })

  if (error) throw error

  const { data: urlData } = supabase.storage
    .from("original-logos")
    .getPublicUrl(path)

  return { path, publicUrl: urlData.publicUrl }
}

export async function uploadGeneratedLogo(buffer: Buffer, userId: string) {
  const supabase = getSupabaseAdmin()
  const path = `${userId}/${crypto.randomUUID()}.png`

  const { error } = await supabase.storage
    .from("generated-logos")
    .upload(path, buffer, { contentType: "image/png" })

  if (error) throw error

  const { data: urlData } = supabase.storage
    .from("generated-logos")
    .getPublicUrl(path)

  return { path, publicUrl: urlData.publicUrl }
}

export function getPublicImageUrl(bucket: string, path: string) {
  const supabase = getSupabase()
  const { data } = supabase.storage.from(bucket).getPublicUrl(path)
  return data.publicUrl
}
