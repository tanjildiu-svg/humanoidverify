import { useState } from "react";
import robot from "@/assets/humanoid-hero.jpg";

export function Hero() {
  const [showEmail, setShowEmail] = useState(false);

  return (
    <section id="top" className="relative md:h-[100svh] md:min-h-[640px] min-h-[100svh] pt-16 overflow-hidden flex items-center scroll-mt-0">
      {/* Wireframe terrain */}
      <div className="absolute inset-0 grid-terrain pointer-events-none opacity-70" />

      {/* Cyan radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-radial)" }}
      />

      {/* Scan line */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent scan-line pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-3 sm:py-4 lg:py-6 grid md:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center">
        {/* LEFT */}
        <div className="md:col-span-7 relative z-10 order-2 md:order-1">
          <div className="inline-flex items-center gap-3 px-3 py-1.5 border border-primary/50 bg-primary/10 rounded-full mb-3 sm:mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan glow-cyan-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-cyan" />
            Premium Domain — For Sale
          </div>

          <h1 className="font-display text-[1.75rem] leading-[1.05] sm:text-4xl md:text-[2.4rem] lg:text-5xl xl:text-6xl font-bold tracking-tight tilt-3d">
            <span className="block text-foreground">The Universal</span>
            <span className="block text-foreground">Standard</span>
            <span className="block text-foreground">
              for{" "}
              <span
                className="italic"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  background: "linear-gradient(135deg, oklch(0.82 0.18 200), oklch(0.78 0.22 320))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "0 0 40px oklch(0.82 0.18 200 / 0.35)",
                }}
              >
                Humanoid Verify.
              </span>
            </span>
          </h1>

          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-muted-foreground max-w-xl leading-relaxed">
            <span className="text-foreground font-semibold">HumanoidVerify.com</span> — the category-defining premium domain for
            cryptographic identity in the robotics era. Available now for acquisition.
          </p>

          <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-expanded={showEmail}
              onClick={() => setShowEmail((s) => !s)}
              className="btn-3d group relative inline-flex items-center gap-2 px-6 sm:px-8 py-3 bg-primary text-primary-foreground font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] rounded-sm transition-transform duration-200 hover:scale-[1.03]"
            >
              <span className="relative z-10">{showEmail ? "Hide Email" : "Inquire to Purchase"}</span>
            </button>
            <a
              href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition"
              key={showEmail ? "open" : "closed"}
              className={`font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-cyan hover:underline break-all email-reveal ${showEmail ? "inline-block" : "hidden"}`}
            >
              tanjildiu@gmail.com
            </a>
          </div>

          {/* stat strip */}
          <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-3 sm:gap-8 max-w-lg border-t border-border pt-3 sm:pt-4">
            {[
              { v: "12.4M", l: "Verified Units" },
              { v: "99.999%", l: "Attestation" },
              { v: "47", l: "Jurisdictions" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-mono text-base sm:text-2xl text-cyan">{s.v}</div>
                <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — robot */}
        <div className="md:col-span-5 relative h-[38vh] sm:h-[44vh] md:h-[78vh] lg:h-[82vh] order-1 md:order-2 perspective-card">
          <div className="absolute -inset-16 sm:-inset-20 bg-primary/10 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none" />
          <img
            src={robot}
            alt="HumanoidVerify cryptographic humanoid authentication robot"
            width={1080}
            height={1600}
            className="relative h-full w-full object-cover rounded-sm card-3d"
            style={{
              objectPosition: "center 0%",
              maskImage:
                "linear-gradient(to bottom, black 80%, transparent 100%), linear-gradient(to left, black 88%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 80%, transparent 100%), linear-gradient(to left, black 88%, transparent 100%)",
              WebkitMaskComposite: "source-in",
            }}
          />
          {/* HUD corners */}
          {[
            "top-0 left-0 border-t border-l",
            "top-0 right-0 border-t border-r",
            "bottom-0 left-0 border-b border-l",
            "bottom-0 right-0 border-b border-r",
          ].map((c) => (
            <div key={c} className={`absolute ${c} w-6 h-6 sm:w-8 sm:h-8 border-primary/60`} />
          ))}
          {/* Floating data tag */}
          <div className="absolute top-1/4 -left-2 md:left-0 glass px-3 py-2 sm:px-4 sm:py-3 rounded-sm font-mono text-[9px] sm:text-[10px] uppercase tracking-widest hidden sm:block float-3d">
            <div className="text-muted-foreground">Identity Hash</div>
            <div className="text-cyan mt-1">0xA7F2...91DC</div>
          </div>
          <div className="absolute bottom-1/4 -right-2 md:right-0 glass px-3 py-2 sm:px-4 sm:py-3 rounded-sm font-mono text-[9px] sm:text-[10px] uppercase tracking-widest hidden sm:block float-3d-delay">
            <div className="text-muted-foreground">Attestation</div>
            <div className="text-cyan mt-1 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-cyan" />
              Verified
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
