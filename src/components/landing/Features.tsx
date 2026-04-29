const features = [
  {
    tag: "01 / Identity",
    title: "Proof of Personhood",
    body: "Zero-knowledge attestation distinguishing biological humans from autonomous humanoids in real-time, on-chain or off-chain.",
    points: ["ZK-SNARK pipeline", "Biometric anchoring", "Sub-200ms latency"],
  },
  {
    tag: "02 / Governance",
    title: "Compliance",
    body: "Pre-certified for EU AI Act, US RAISE, and ISO/IEC 42001. Audit trails are tamper-evident by cryptographic construction.",
    points: ["EU AI Act ready", "SOC 2 Type II", "Immutable ledger"],
  },
  {
    tag: "03 / Hardware",
    title: "Silicon Attestation",
    body: "Embedded TPM signing at the actuator layer. Every motion, every directive — provably issued by an authorized operator.",
    points: ["Secure enclave", "Per-joint signing", "Tamper response"],
  },
];

export function Features() {
  return (
    <section id="protocol" className="relative py-32 px-6 lg:px-12 noise scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4">
              — The Protocol
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-2xl">
              Three layers. <br />
              <span className="text-gradient">One verifiable truth.</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            HumanoidVerify operates as connective tissue between humans, machines,
            and the legal systems that govern both.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              id={i === 1 ? "compliance" : i === 2 ? "docs" : undefined}
              className="glass glass-hover rounded-sm p-8 group relative overflow-hidden scroll-mt-24"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan">
                {f.tag}
              </div>
              <h3 className="font-display text-2xl font-semibold mt-4">{f.title}</h3>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{f.body}</p>

              <div className="mt-8 pt-6 border-t border-border space-y-2.5">
                {f.points.map((p) => (
                  <div key={p} className="flex items-center gap-3 font-mono text-xs">
                    <span className="w-1 h-1 bg-primary rounded-full" />
                    <span className="text-muted-foreground">{p}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        <div id="docs" className="scroll-mt-24 mt-24 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-cyan mb-4">— Documentation</div>
            <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Integration <span className="text-gradient">specifications.</span>
            </h3>
            <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed">
              Reference architecture, SDK manifests, signing schemas, and audit hooks. Full technical
              documentation is delivered to the acquiring party upon transfer of the domain.
            </p>
          </div>
          <div className="glass rounded-sm p-6 font-mono text-xs leading-relaxed">
            <div className="text-cyan mb-3">// humanoid-verify.spec</div>
            <div className="text-muted-foreground">POST /v1/attest</div>
            <div className="text-muted-foreground">→ <span className="text-foreground">{"{ unit_id, sig, tpm_quote }"}</span></div>
            <div className="text-muted-foreground mt-2">RESPONSE 200</div>
            <div className="text-muted-foreground">← <span className="text-foreground">{"{ verified: true, hash }"}</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
