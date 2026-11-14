export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
        <span className="font-mono text-sm text-[var(--text-tertiary)]">mm.</span>
        <span className="text-xs text-[var(--text-tertiary)]">
          © {new Date().getFullYear()} Morteza Mogharrab · Calgary, Canada
        </span>
      </div>
    </footer>
  );
}
