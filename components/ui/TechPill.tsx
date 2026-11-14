/** A technology name. Plain text with a hairline, not a coloured badge. */
export function TechPill({ label }: { label: string }) {
  return (
    <li className="rounded-[3px] border border-rule bg-panel px-2 py-0.5 text-[0.8125rem] leading-6 text-graphite">
      {label}
    </li>
  );
}

export function TechList({ items, label, className = '' }: { items: string[]; label: string; className?: string }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <TechPill key={t} label={t} />
      ))}
    </ul>
  );
}
