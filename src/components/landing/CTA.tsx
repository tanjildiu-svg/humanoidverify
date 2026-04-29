export function CTA() {
  return (
    <section id="enterprise" className="relative py-24 md:py-32 px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 grid-terrain opacity-60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 100%, oklch(0.82 0.18 200 / 0.18), transparent 60%)" }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-6">
          — Domain Acquisition
        </div>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
          HumanoidVerify.com <br />
          <span className="text-gradient">is for sale.</span>
        </h2>
        <p className="mt-6 md:mt-8 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          A category-defining brand for the humanoid robotics era. Own the universal
          standard before your competitors do. Serious inquiries only.
        </p>

        <a
          href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition"
          className="mt-10 inline-flex items-center gap-3 px-5 py-3 glass rounded-sm font-mono text-sm hover:border-primary/40 transition-colors"
        >
          <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Contact</span>
          <span className="text-cyan">tanjildiu@gmail.com</span>
        </a>

        <div className="mt-20 md:mt-24 pt-12 border-t border-border">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground text-center mb-8">
            Relevant to leaders in
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 opacity-60">
            {["TESLA", "BOSTON DYNAMICS", "FIGURE", "AGILITY", "1X TECH"].map((c) => (
              <div key={c} className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground text-center">
                {c}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
