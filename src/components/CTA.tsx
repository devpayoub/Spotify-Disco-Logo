"use client";
import { useRef } from "react";

export default function CTA() {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="py-section-gap px-gutter relative overflow-hidden">
      {/* Deep green radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[400px] bg-primary-container/8 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-primary-container/10 border border-primary-container/20 px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-primary-container pulse-animation inline-block" />
          <span className="text-primary-container font-label-sm text-label-sm tracking-widest uppercase">
            Ready to Transform?
          </span>
        </div>

        <h2 className="font-display-xl-mobile md:font-headline-lg text-white mb-6 leading-tight">
          Your Logo. <br />
          <span className="text-primary-container">Elevated to Art.</span>
        </h2>

        <p className="text-on-surface-variant font-body-lg mb-12 max-w-xl mx-auto">
          Upload any logo and watch DiscoAI turn it into a cinematic 3D glass mosaic icon — completely free.
        </p>

        {/* CTA group */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input ref={inputRef} type="file" accept="image/*" className="hidden" />
          <button
            onClick={() => inputRef.current?.click()}
            className="group relative px-10 py-5 bg-primary-container text-black font-extrabold text-base rounded-full pulse-animation hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(30,215,96,0.35)] flex items-center gap-3"
          >
            <span className="material-symbols-outlined text-xl leading-none">rocket_launch</span>
            Upload Your Logo Free
          </button>
          <span className="text-on-surface-variant font-label-sm text-label-sm opacity-60">
            No account needed · 1024×1024 output
          </span>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-4 border-t border-white/5 pt-12">
          {[
            { value: "10K+", label: "Logos Transformed" },
            { value: "Free", label: "No API Key Needed" },
            { value: "~30s", label: "Average Generation" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-primary-container font-extrabold text-3xl mb-1">{stat.value}</div>
              <div className="text-on-surface-variant font-label-sm text-label-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
