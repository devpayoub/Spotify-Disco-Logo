"use client"

import { useEffect, useState } from "react"

const progressTexts = [
  "Uploading...",
  "Generating reflections...",
  "Building disco tiles...",
  "Rendering final logo...",
]

export default function LoadingScreen() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev < progressTexts.length - 1 ? prev + 1 : prev))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex flex-col items-center justify-center">
      <div className="relative mb-12">
        <div className="w-24 h-24 rounded-full bg-primary-container/20 animate-pulse-glow flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-primary-container/40 animate-ping" />
        </div>
      </div>

      <div className="text-center">
        <p className="text-primary-container font-bold text-xl mb-2">
          {progressTexts[step]}
        </p>
        <p className="text-on-surface-variant text-sm">
          AI is working its magic...
        </p>
      </div>

      <div className="mt-12 flex gap-2">
        {progressTexts.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              i <= step ? "bg-primary-container" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
