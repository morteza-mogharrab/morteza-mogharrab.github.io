import type { ReactNode } from 'react';

export interface TitleBlockField {
  label: string;
  value: ReactNode;
  /** Wider cell for longer values. */
  wide?: boolean;
}

/**
 * The block in the corner of every engineering drawing: who drew it, what it
 * is, its status and revision. Here it holds the facts a reader scans first.
 */
export function TitleBlock({ fields, className = '' }: { fields: TitleBlockField[]; className?: string }) {
  return (
    <dl
      className={`grid grid-cols-2 border-t border-l border-ink bg-panel lg:grid-cols-6 ${className}`}
    >
      {fields.map((f) => (
        <div
          key={f.label}
          className={`border-r border-b border-ink px-3 py-2.5 ${f.wide ? 'col-span-2' : ''}`}
        >
          <dt className="type-label">{f.label}</dt>
          <dd className="mt-1 text-[0.9375rem] leading-snug text-ink">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// Full class names (not built from strings) so Tailwind keeps them.
const LAMP = { ok: 'lamp lamp-ok', warn: 'lamp lamp-warn', off: 'lamp lamp-off' } as const;

export function Status({ tone, children }: { tone: 'ok' | 'warn' | 'off'; children: ReactNode }) {
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className={`${LAMP[tone]} translate-y-[-1px]`} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
