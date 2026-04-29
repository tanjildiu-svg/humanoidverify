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
          — Enterprise Access
        </div>
        <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          Built for the <br />
          <span className="text-gradient">post-labor economy.</span>
        </h2>
        <p className="mt-8 text-lg text-muted-foreground max-w-xl mx-auto">
          Manufacturers, sovereign regulators, and infrastructure operators integrate
          HumanoidVerify before deployment. Speak with our protocol team.
        </p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button className="px-10 py-4 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-[0.25em] rounded-sm glow-cyan hover:scale-[1.02] transition-transform">
            Inquire Now
          </button>
          <button className="px-10 py-4 border border-border hover:border-primary/40 hover:text-cyan font-mono text-xs uppercase tracking-[0.25em] rounded-sm transition-all">
            Schedule Briefing
          </button>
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
