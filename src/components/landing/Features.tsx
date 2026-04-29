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
    <section id="protocol" className="relative py-32 px-6 lg:px-12 noise">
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
          {features.map((f) => (
            <div key={f.title} className="glass glass-hover rounded-sm p-8 group relative overflow-hidden">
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

              <div className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-cyan opacity-60 group-hover:opacity-100 transition-opacity cursor-pointer">
                Inquire →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
