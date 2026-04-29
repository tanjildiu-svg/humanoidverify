export function Nav() {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <a href="#top" onClick={(e) => handleNav(e, "top")} className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-sm bg-primary/10 border border-primary/40 grid place-items-center glow-cyan-sm">
            <div className="w-2 h-2 rounded-full bg-primary pulse-cyan" />
          </div>
          <span className="font-mono text-sm tracking-[0.2em] uppercase">
            Humanoid<span className="text-cyan">Verify</span>
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-muted-foreground">
          <a href="#protocol" onClick={(e) => handleNav(e, "protocol")} className="hover:text-foreground transition-colors">Protocol</a>
          <a href="#compliance" onClick={(e) => handleNav(e, "compliance")} className="hover:text-foreground transition-colors">Compliance</a>
          <a href="#docs" onClick={(e) => handleNav(e, "docs")} className="hover:text-foreground transition-colors">Docs</a>
          <a href="#enterprise" onClick={(e) => handleNav(e, "enterprise")} className="hover:text-foreground transition-colors">Enterprise</a>
        </div>
        <a
          href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition"
          className="text-xs font-mono uppercase tracking-widest px-4 py-2 border border-primary/40 text-cyan hover:bg-primary/10 hover:glow-cyan-sm transition-all rounded-sm"
        >
          Inquire
        </a>
      </div>
    </nav>
  );
}
