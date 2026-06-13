"use client"

import { useEffect, useRef } from "react"

type PreviewSectionProps = {
  originalUrl: string
  generatedUrl: string
}

export default function PreviewSection({ originalUrl, generatedUrl }: PreviewSectionProps) {
  const sliderRef = useRef<HTMLDivElement>(null)
  const handleRef = useRef<HTMLDivElement>(null)
  const beforeMaskRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slider = sliderRef.current
    const handle = handleRef.current
    const beforeMask = beforeMaskRef.current
    if (!slider || !handle || !beforeMask) return

    let isResizing = false

    const moveSlider = (clientX: number) => {
      const rect = slider.getBoundingClientRect()
      const x = clientX - rect.left
      const pct = Math.max(0, Math.min(100, (x / rect.width) * 100))
      handle.style.left = `${pct}%`
      beforeMask.style.width = `${pct}%`
    }

    const onMouseDown = () => { isResizing = true }
    const onMouseUp = () => { isResizing = false }
    const onMouseMove = (e: MouseEvent) => { if (isResizing) moveSlider(e.clientX) }
    const onTouchMove = (e: TouchEvent) => { if (isResizing) moveSlider(e.touches[0].clientX) }

    handle.addEventListener("mousedown", onMouseDown)
    handle.addEventListener("touchstart", onMouseDown)
    window.addEventListener("mouseup", onMouseUp)
    window.addEventListener("touchend", onMouseUp)
    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("touchmove", onTouchMove)

    handle.style.left = "50%"
    beforeMask.style.width = "50%"

    return () => {
      handle.removeEventListener("mousedown", onMouseDown)
      handle.removeEventListener("touchstart", onMouseDown)
      window.removeEventListener("mouseup", onMouseUp)
      window.removeEventListener("touchend", onMouseUp)
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("touchmove", onTouchMove)
    }
  }, [])

  const handleDownload = async () => {
    try {
      const res = await fetch(generatedUrl)
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "logoai-generated.png"
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      window.open(generatedUrl, "_blank")
    }
  }

  return (
    <section className="py-section-gap px-gutter bg-surface-container-lowest relative overflow-hidden">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-12 scroll-reveal">
          <h2 className="font-headline-lg text-headline-lg mb-4">
            Your Transformed Logo
          </h2>
          <p className="text-on-surface-variant font-body-lg">
            Drag the slider to compare before and after.
          </p>
        </div>

        <div
          ref={sliderRef}
          className="relative max-w-4xl mx-auto rounded-xl overflow-hidden glass-card shadow-2xl aspect-square md:aspect-[16/9] select-none"
        >
          <img
            alt="Generated 3D Logo"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            src={generatedUrl}
          />

          <div
            ref={beforeMaskRef}
            className="absolute inset-0 w-1/2 overflow-hidden border-r-2 border-primary-container z-10 pointer-events-none"
          >
            <img
              alt="Original Logo"
              className="absolute inset-0 h-full object-cover"
              src={originalUrl}
              style={{ width: "896px", maxWidth: "none" }}
            />
          </div>

          <div className="absolute top-4 left-4 z-20 bg-black/50 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase border border-white/10">
            Before
          </div>
          <div className="absolute top-4 right-4 z-20 bg-primary-container text-black px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
            After
          </div>

          <div
            ref={handleRef}
            className="absolute top-0 bottom-0 left-1/2 -ml-0.5 w-1 bg-primary-container z-30 slider-handle flex items-center justify-center"
          >
            <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(30,215,96,0.6)]">
              <span className="material-symbols-outlined text-black font-bold">
                unfold_more
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleDownload}
            className="px-10 py-5 bg-primary-container text-black font-bold text-lg rounded-full pulse-animation hover:scale-105 transition-transform flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-xl leading-none">download</span>
            Download PNG
          </button>
        </div>
      </div>
    </section>
  )
}
