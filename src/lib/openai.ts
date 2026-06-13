import OpenAI from "openai"

// Single Pollinations client — handles both vision (text) and image generation
// Docs: https://gen.pollinations.ai/docs
const pollinations = new OpenAI({
  baseURL: "https://gen.pollinations.ai/v1",
  apiKey: process.env.POLLINATIONS_API_KEY,
})

export async function generateSpotifyLogo(imageUrl: string): Promise<Buffer> {
  // Step 1: Analyze the uploaded logo using qwen-vision (free text model with vision support)
  const analysisResponse = await pollinations.chat.completions.create({
    model: "qwen-vision", // FREE text model that supports image input
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Analyze this logo. Return a JSON object with two keys: 'shape' (a brief description of its main shape or symbol, e.g. 'a circle with a musical note') and 'colors' (its main brand colors, e.g. 'green and black').",
          },
          { type: "image_url", image_url: { url: imageUrl } },
        ],
      },
    ],
    response_format: { type: "json_object" },
  })

  const analysisContent = analysisResponse.choices[0].message.content
  if (!analysisContent) throw new Error("Failed to analyze logo with Pollinations vision model")

  const analysis = JSON.parse(analysisContent)
  const shape = analysis.shape || "custom symbol"
  const colors = analysis.colors || "vibrant colors"

  // Step 2: Build the premium 3D mosaic prompt
  const prompt = `Create a premium 3D app icon logo in a glossy glass mosaic disco-ball style. The main object is a ${shape}, made of small reflective tiled glass pieces in ${colors}. Place it inside a black rounded-square app icon background with soft beveled edges. Add cinematic studio lighting, glossy reflections, subtle sparkle highlights, rim light, realistic shadow, high contrast, luxury tech branding style, clean composition, centered icon, no text, no watermark.`

  // Step 3: Generate the new logo using Pollinations image generation (flux model)
  const response = await pollinations.images.generate({
    model: "flux", // FREE image model — flat rate per image
    prompt,
    n: 1,
    size: "1024x1024",
    response_format: "b64_json",
  })

  const data = response.data
  if (!data?.[0]?.b64_json) throw new Error("No image generated from Pollinations")
  return Buffer.from(data[0].b64_json, "base64")
}
