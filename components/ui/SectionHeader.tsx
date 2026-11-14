import type { ReactNode } from 'react';

interface SectionHeaderProps {
  id: string;
  title: string;
  intro?: ReactNode;
}

/** Heading for a home-page section: a heavy rule, the title, an optional intro. */
export function SectionHeader({ id, title, intro }: SectionHeaderProps) {
  return (
    <div className="border-t-2 border-ink pt-5">
      <h2 id={id} className="type-heading text-[1.75rem] sm:text-[2.125rem]">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-prose text-graphite">{intro}</p>}
    </div>
  );
}
