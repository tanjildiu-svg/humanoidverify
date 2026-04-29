export function Footer() {
  return (
    <footer className="border-t border-border px-6 lg:px-12 py-12 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div>© 2026 HumanoidVerify Labs · Zurich</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-cyan transition-colors">Privacy</a>
          <a href="#" className="hover:text-cyan transition-colors">Terms</a>
          <a href="#" className="hover:text-cyan transition-colors">Status</a>
        </div>
      </div>
    </footer>
  );
}
