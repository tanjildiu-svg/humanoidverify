import { useState } from "react";

export function CTA() {
  const [showEmail, setShowEmail] = useState(false);
  return (
    <section id="enterprise" className="relative py-16 md:py-20 px-6 lg:px-12 overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 grid-terrain opacity-60 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 100%, oklch(0.82 0.18 200 / 0.18), transparent 60%)" }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4">
          — Domain Acquisition
        </div>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
          HumanoidVerify.com <br />
          <span className="text-gradient">premium domain is for sale.</span>
        </h2>
        <p className="mt-4 md:mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          A category-defining brand for the humanoid robotics era. Own the universal
          standard before your competitors do. Serious inquiries only.
        </p>

        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            type="button"
            aria-expanded={showEmail}
            onClick={() => setShowEmail((s) => !s)}
            className="group relative inline-flex items-center gap-3 px-8 py-3.5 bg-primary text-primary-foreground font-mono text-xs uppercase tracking-[0.25em] rounded-sm overflow-hidden border border-primary/60 transition-all duration-500 hover:tracking-[0.35em] hover:shadow-[0_0_40px_oklch(0.82_0.18_200/0.6)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative z-10">{showEmail ? "Hide Email" : "Inquire"}</span>
            <span className="relative z-10 inline-block transition-transform duration-500 group-hover:translate-x-1">→</span>
          </button>
          <a
            href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition"
            key={showEmail ? "open" : "closed"}
            className={`font-mono text-xs uppercase tracking-[0.2em] text-cyan hover:underline break-all email-reveal ${showEmail ? "inline-block" : "hidden"}`}
          >
            tanjildiu@gmail.com
          </a>
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-border">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground text-center mb-6">
            Relevant to leaders in
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 opacity-60">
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
