export function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border px-6 lg:px-12 py-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <div className="max-w-7xl mx-auto relative flex flex-col sm:flex-row items-center justify-center gap-4">
        <div className="text-center">© 2026 HumanoidVerify.com</div>
        <button
          type="button"
          onClick={scrollTop}
          className="btn-3d sm:absolute sm:right-0 px-4 py-2 border border-primary/40 text-cyan hover:bg-primary/10 hover:glow-cyan-sm transition-all rounded-sm"
          aria-label="Back to top"
        >
          ↑ Back to Top
        </button>
      </div>
    </footer>
  );
}
