export function Footer() {
  return (
    <footer className="border-t border-border px-6 lg:px-12 py-10 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>© 2026 HumanoidVerify.com</div>
        <a
          href="mailto:tanjildiu@gmail.com?subject=Inquiry%3A%20HumanoidVerify.com%20Domain%20Acquisition"
          className="px-4 py-2 border border-primary/40 text-cyan hover:bg-primary/10 hover:glow-cyan-sm transition-all rounded-sm"
        >
          Inquire — tanjildiu@gmail.com
        </a>
      </div>
    </footer>
  );
}
