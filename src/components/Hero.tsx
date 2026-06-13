"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import LoadingScreen from "./LoadingScreen";
import PreviewSection from "./PreviewSection";

const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
const MAX_SIZE = 10 * 1024 * 1024;

function validateImage(file: File): string | null {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return "Invalid file type. Allowed: PNG, JPG, WEBP, SVG";
  }
  if (file.size > MAX_SIZE) {
    return "File too large. Maximum size is 10MB";
  }
  return null;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<"hero" | "loading" | "preview">("hero");
  const [originalUrl, setOriginalUrl] = useState("");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      x!: number;
      y!: number;
      size!: number;
      speedY!: number;
      speedX!: number;
      opacity!: number;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * window.innerWidth;
        this.y = window.innerHeight + 20;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 0.5 + 0.2;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        if (this.y < -20) this.reset();
      }
      draw() {
        ctx!.fillStyle = `rgba(30, 215, 96, ${this.opacity})`;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.floor(window.innerWidth / 15);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const animateParticles = () => {
      if (!canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    window.addEventListener("resize", handleResize);
    resizeCanvas();
    initParticles();
    animateParticles();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const uploadAndGenerate = useCallback(async (file: File) => {
    const error = validateImage(file);
    if (error) {
      alert(error);
      return;
    }

    setPreview(URL.createObjectURL(file));
    setPhase("loading");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      const uploadData = await uploadRes.json();

      if (!uploadData.success) {
        alert(uploadData.error || "Upload failed");
        setPhase("hero");
        return;
      }

      const genRes = await fetch("/api/generate-logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadData.imageUrl }),
      });
      const genData = await genRes.json();

      if (!genData.success) {
        alert(genData.error || "Generation failed");
        setPhase("hero");
        return;
      }

      setOriginalUrl(uploadData.imageUrl);
      setGeneratedUrl(genData.generatedUrl);
      setPhase("preview");
    } catch {
      alert("Network error. Please try again.");
      setPhase("hero");
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadAndGenerate(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadAndGenerate(file);
  }, [uploadAndGenerate]);

  if (phase === "loading") {
    return <LoadingScreen />;
  }

  if (phase === "preview") {
    return <PreviewSection originalUrl={originalUrl} generatedUrl={generatedUrl} />;
  }

  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-24 pb-20 px-gutter overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-40"
        id="hero-particles"
      ></canvas>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-6 flex justify-center">
          <div className="relative group float-animation">
            <div className="absolute inset-[-20px] bg-primary-container/20 blur-[40px] rounded-full rotate-glow"></div>
            <img
              alt="DiscoAI 3D Emblem"
              className="w-28 h-28 md:w-40 md:h-40 rounded-full relative z-10 border border-white/20 shadow-2xl object-cover"
              src="/images/spotify-disco-default.png"
            />
          </div>
        </div>

        <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg mb-4 text-white scroll-reveal">
          Transform Any Logo Into a{" "}
          <span className="text-primary-container">Disco-Style</span>{" "}
          Masterpiece
        </h1>

        <p className="font-body-md text-body-md text-on-surface-variant mb-6 max-w-2xl mx-auto scroll-reveal">
          Upload your logo and instantly convert it into a premium 3D glass mosaic disco icon with AI-driven precision and cinematic lighting.
        </p>

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />


        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            max-w-xl mx-auto p-6 rounded-xl border-2 border-dashed cursor-pointer
            transition-all duration-300
            ${isDragging
              ? "border-primary-container bg-primary-container/10 scale-[1.02]"
              : "border-primary-container/30 hover:border-primary-container"
            }
          `}
        >
          {preview ? (
            <div className="flex flex-col items-center gap-4">
              <img
                src={preview}
                alt="Preview"
                className="w-32 h-32 object-contain rounded-lg"
              />
              <p className="text-sm text-on-surface-variant">Click to change file</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined text-3xl">cloud_upload</span>
              </div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Drag and drop your SVG, PNG or JPG here
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
