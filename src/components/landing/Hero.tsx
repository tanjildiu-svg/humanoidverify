import robot from "@/assets/humanoid-hero.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-16 overflow-hidden noise">
      {/* Wireframe terrain */}
      <div className="absolute inset-0 grid-terrain pointer-events-none" />

      {/* Cyan radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-radial)" }}
      />

      {/* Scan line */}
      <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent scan-line pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-20 lg:pt-28 pb-32 grid lg:grid-cols-12 gap-12 items-center">
        {/* LEFT */}
        <div className="lg:col-span-7 relative z-10">
          <div className="inline-flex items-center gap-3 px-3 py-1.5 border border-primary/50 bg-primary/10 rounded-full mb-8 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan glow-cyan-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-cyan" />
            Premium Domain — For Sale
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight">
            <span className="block text-foreground">The Universal</span>
            <span className="block text-foreground">Standard for</span>
            <span className="block text-gradient">Humanoid</span>
            <span className="block text-cyan" style={{ textShadow: "0 0 40px oklch(0.82 0.18 200 / 0.6)" }}>
              Authentication.
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            <span className="text-foreground font-semibold">HumanoidVerify.com</span> — the category-defining domain for
            cryptographic identity in the robotics era. Available now for acquisition.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition&body=Hi%2C%0A%0AI%27m%20interested%20in%20acquiring%20HumanoidVerify.com.%0A%0AOffer%3A%20%0ACompany%3A%20%0ATimeline%3A%20%0A%0AThanks."
              className="group relative px-8 py-3.5 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-[0.25em] rounded-sm glow-cyan hover:scale-[1.02] transition-transform"
            >
              <span className="relative z-10">Inquire to Purchase</span>
              <div className="absolute inset-0 rounded-sm bg-primary opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
            </a>
            <a
              href="mailto:tanjildiu@gmail.com"
              className="px-8 py-3.5 border border-border hover:border-primary/40 hover:text-cyan font-mono text-xs uppercase tracking-[0.25em] rounded-sm transition-all"
            >
              tanjildiu@gmail.com →
            </a>
          </div>

          {/* stat strip */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg border-t border-border pt-8">
            {[
              { v: "12.4M", l: "Verified Units" },
              { v: "99.999%", l: "Attestation" },
              { v: "47", l: "Jurisdictions" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-mono text-2xl text-cyan">{s.v}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — robot */}
        <div className="lg:col-span-5 relative h-[60vh] lg:h-[85vh]">
          <div className="absolute -inset-20 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
          <img
            src={robot}
            alt="HumanoidVerify cryptographic humanoid authentication robot"
            width={1080}
            height={1600}
            className="relative h-full w-full object-cover object-center rounded-sm"
            style={{
              maskImage: "linear-gradient(to bottom, black 70%, transparent 100%), linear-gradient(to left, black 80%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%), linear-gradient(to left, black 80%, transparent 100%)",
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
            <div key={c} className={`absolute ${c} w-8 h-8 border-primary/60`} />
          ))}
          {/* Floating data tag */}
          <div className="absolute top-1/3 -left-4 lg:left-0 glass px-4 py-3 rounded-sm font-mono text-[10px] uppercase tracking-widest hidden md:block">
            <div className="text-muted-foreground">Identity Hash</div>
            <div className="text-cyan mt-1">0xA7F2...91DC</div>
          </div>
          <div className="absolute bottom-1/4 -right-4 lg:right-0 glass px-4 py-3 rounded-sm font-mono text-[10px] uppercase tracking-widest hidden md:block">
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
