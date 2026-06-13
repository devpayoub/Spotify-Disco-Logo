<div align="center">
  <img src="public/images/spotify-disco-default.png" width="80" alt="DiscoAI Logo" />

  <h1>Spotify Disco Logo</h1>

  <p><strong>Transform any logo into a premium 3D glass mosaic disco icon — powered by AI.</strong></p>

  <p>
    <a href="https://github.com/devpayoub"><img src="https://img.shields.io/badge/author-devpayoub-1ed760?style=flat-square&logo=github&logoColor=white" alt="Author" /></a>
    <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/AI-Pollinations.ai-1ed760?style=flat-square" alt="Pollinations AI" />
    <img src="https://img.shields.io/badge/free-no%20OpenAI%20key-brightgreen?style=flat-square" alt="Free" />
  </p>

  <br/>

  ![Spotify Disco Logo Landing Page](public/images/readme.PNG)

</div>

---

## ✨ What is Spotify Disco Logo?

**Spotify Disco Logo** takes any logo you upload and uses AI vision + image generation to recreate it as a **cinematic 3D glass mosaic disco ball icon** — with studio lighting, reflective tiles, glossy highlights, and rim light — all in one click, completely free.

> Upload a flat 2D logo → AI analyzes its shape & colors → Generates a premium 3D icon

---

## 🚀 Features

- 🖼️ **Drag & Drop Upload** — SVG, PNG, JPG, WEBP up to 10MB
- 🧠 **AI Vision Analysis** — Automatically reads your logo's shape and brand colors
- ✨ **3D Glass Mosaic Generation** — Cinematic disco-ball style render at 1024×1024
- ☁️ **Supabase Storage** — Uploaded and generated images are stored in the cloud
- ⚡ **Free** — Uses Pollinations.ai (no OpenAI key required)
- 🌗 **Dark Mode** — Spotify-inspired dark green aesthetic throughout

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Vision AI | [Pollinations.ai](https://gen.pollinations.ai) — `qwen-vision` |
| Image Generation | [Pollinations.ai](https://gen.pollinations.ai) — `flux` |
| Storage | [Supabase](https://supabase.com/) Storage |
| Language | TypeScript |

---

## 🔧 How It Works

```
1. User uploads a logo (PNG/JPG/SVG)
        ↓
2. Logo is stored in Supabase Storage
        ↓
3. qwen-vision analyzes shape + colors → returns JSON
        ↓
4. A cinematic 3D prompt is built from the analysis
        ↓
5. Pollinations flux model generates the 3D disco icon
        ↓
6. Generated image is stored & returned to the user
```

---

## 📦 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/devpayoub/Spotify-Disco-Logo.git
cd Spotify-Disco-Logo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Pollinations.ai (get your key at https://enter.pollinations.ai)
POLLINATIONS_API_KEY=sk_your_pollinations_key
```

### 4. Set up Supabase Storage

In your Supabase project:
1. Go to **Storage** → Create a bucket named `logos`
2. Set the bucket to **Public**
3. Add a policy allowing anonymous uploads (or use the service role key)

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 API Keys

| Key | Where to get it | Required |
|---|---|---|
| `POLLINATIONS_API_KEY` | [enter.pollinations.ai](https://enter.pollinations.ai) | ✅ Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project settings | ✅ Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase project settings | ✅ Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase project settings | ✅ Yes |

> **Pollinations.ai** is free — no credit card required. Get a key at [enter.pollinations.ai](https://enter.pollinations.ai).

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── upload/          # Handles logo upload to Supabase
│   │   └── generate-logo/   # Calls Pollinations vision + image APIs
│   ├── globals.css          # Design system tokens & animations
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Hero.tsx             # Upload interface
│   ├── HowItWorks.tsx       # 3-step explainer
│   ├── CTA.tsx              # Call to action section
│   ├── Navbar.tsx           # Top navigation
│   ├── LoadingScreen.tsx    # Generation progress screen
│   └── PreviewSection.tsx   # Before/after result view
└── lib/
    ├── openai.ts            # Pollinations API client & generation logic
    └── supabase.ts          # Supabase storage helpers
```

---

## 👤 Author

**devpayoub** — [github.com/devpayoub](https://github.com/devpayoub)

---

## 📄 License

MIT — free to use and modify.
