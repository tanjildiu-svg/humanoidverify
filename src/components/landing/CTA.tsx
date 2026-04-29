export function CTA() {
  return (
    <section id="enterprise" className="relative py-32 px-6 lg:px-12 overflow-hidden">
      <div className="absolute inset-0 grid-terrain opacity-60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 100%, oklch(0.82 0.18 200 / 0.18), transparent 60%)" }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-6">
          — Domain Acquisition
        </div>
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          HumanoidVerify.com <br />
          <span className="text-gradient">is for sale.</span>
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto">
          A category-defining brand for the humanoid robotics era. Own the universal
          standard before your competitors do. Serious inquiries only.
        </p>

        <div className="mt-10 inline-flex items-center gap-3 px-5 py-3 glass rounded-sm font-mono text-sm">
          <span className="text-muted-foreground uppercase tracking-widest text-[10px]">Contact</span>
          <span className="text-cyan">tanjildiu@gmail.com</span>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition&body=Hi%2C%0A%0AI%27m%20interested%20in%20acquiring%20HumanoidVerify.com.%0A%0AOffer%3A%20%0ACompany%3A%20%0ATimeline%3A%20%0A%0AThanks."
            className="px-10 py-4 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-[0.25em] rounded-sm glow-cyan hover:scale-[1.02] transition-transform"
          >
            Submit Offer
          </a>
          <a
            href="mailto:tanjildiu@gmail.com?subject=HumanoidVerify.com%20—%20Questions"
            className="px-10 py-4 border border-border hover:border-primary/40 hover:text-cyan font-mono text-xs uppercase tracking-[0.25em] rounded-sm transition-all"
          >
            Ask a Question
          </a>
        </div>

        <div className="mt-24 pt-12 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50">
          {["BOSTON DYNAMICS", "FIGURE", "AGILITY", "1X TECH"].map((c) => (
            <div key={c} className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground text-center">
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
