export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "file_upload",
      title: "Upload Your Logo",
      desc: "Drop any SVG, PNG, or JPG. Our engine reads your logo's shapes, colors, and geometry in seconds.",
      delay: "0ms",
    },
    {
      number: "02",
      icon: "auto_awesome",
      title: "AI Transforms It",
      desc: "Vision AI analyzes your brand identity and crafts a cinematic 3D glass mosaic prompt — unique to your logo.",
      delay: "120ms",
      featured: true,
    },
    {
      number: "03",
      icon: "download_done",
      title: "Download & Use",
      desc: "Get a high-resolution 1024×1024 render with cinematic lighting, ready for apps, socials, and branding.",
      delay: "240ms",
    },
  ];

  return (
    <section className="py-section-gap px-gutter relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-container/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-container-max mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20 scroll-reveal">
          <span className="inline-block text-primary-container font-label-sm text-label-sm tracking-widest uppercase mb-4 shimmer-effect px-4 py-1.5 rounded-full border border-primary-container/20">
            How It Works
          </span>
          <h2 className="font-headline-lg text-headline-lg text-white mt-4">
            Three Steps to{" "}
            <span className="text-primary-container">Disco Magic</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-16 left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px bg-gradient-to-r from-transparent via-primary-container/30 to-transparent pointer-events-none" />

          {steps.map((step) => (
            <div
              key={step.number}
              className={`relative group rounded-2xl p-8 scroll-reveal transition-all duration-500 ${
                step.featured
                  ? "bg-gradient-to-b from-primary-container/10 to-surface-container border border-primary-container/30 shadow-[0_0_60px_rgba(30,215,96,0.12)]"
                  : "bg-surface-container border border-white/5 hover:border-primary-container/20"
              }`}
              style={{ transitionDelay: step.delay }}
            >
              {/* Step number badge */}
              <div className="flex items-start justify-between mb-8">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    step.featured
                      ? "bg-primary-container text-black"
                      : "bg-surface-container-high text-primary-container"
                  }`}
                >
                  <span className="material-symbols-outlined text-3xl">
                    {step.icon}
                  </span>
                </div>
                <span
                  className={`font-display-xl text-5xl font-extrabold leading-none ${
                    step.featured
                      ? "text-primary-container/40"
                      : "text-white/8"
                  }`}
                >
                  {step.number}
                </span>
              </div>

              <h3 className="font-headline-md text-headline-md text-white mb-3">
                {step.title}
              </h3>
              <p className="text-on-surface-variant font-body-md leading-relaxed">
                {step.desc}
              </p>

              {/* Featured glow dot */}
              {step.featured && (
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary-container shadow-[0_0_12px_4px_rgba(30,215,96,0.6)] pulse-animation" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
