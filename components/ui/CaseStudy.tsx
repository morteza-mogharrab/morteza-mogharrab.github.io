import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { CASE_STUDIES, type Project } from '@/lib/projects';
import { TitleBlock, type TitleBlockField } from './TitleBlock';
import { TechList } from './TechPill';
import { ProjectMeta } from './ProjectCard';

/* ─── Page layout ──────────────────────────────────────────────────────────── */

export interface TocEntry {
  id: string;
  title: string;
}

interface CaseLayoutProps {
  project: Project;
  /** Optional longer heading; defaults to the project title. */
  heading?: string;
  lead: ReactNode;
  facts: TitleBlockField[];
  toc: TocEntry[];
  stack: string[];
  children: ReactNode;
}

/**
 * Shared frame for every case study: what it is and my role up front, the
 * facts in a title block, a contents list for long pages, then the sections.
 */
export function CaseLayout({ project, heading, lead, facts, toc, stack, children }: CaseLayoutProps) {
  const index = CASE_STUDIES.findIndex((p) => p.id === project.id);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <>
      <Nav />
      <main id="main" className="mx-auto max-w-page px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
        <Link href="/#work" className="link inline-flex items-center gap-2 text-[0.9375rem] text-graphite no-underline hover:underline">
          <ArrowLeft size={16} aria-hidden="true" />
          All work
        </Link>

        <header className="mt-10">
          <ProjectMeta project={project} />
          <h1 className="type-display mt-4 max-w-[22ch] text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem]">
            {heading ?? project.title}
          </h1>
          <div className="mt-6 max-w-prose text-lg leading-relaxed text-graphite sm:text-xl sm:leading-relaxed">
            {lead}
          </div>
          <TitleBlock fields={facts} className="mt-10" />
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="On this page" className="no-print hidden lg:block">
            <div className="sticky top-24">
              <p className="type-label">On this page</p>
              <ol className="mt-3 space-y-2 border-l border-rule text-[0.9375rem]">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-graphite hover:border-ink hover:text-ink">
                      {t.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 space-y-16">
            {children}

            <section aria-labelledby="stack" className="border-t border-rule pt-8">
              <h2 id="stack" className="type-heading text-xl">
                Technology
              </h2>
              <TechList items={stack} label="Technologies used" className="mt-4" />
            </section>

            <nav aria-label="Next case study" className="border-t-2 border-ink pt-6">
              <p className="type-label">Next case study</p>
              <Link href={next.href} className="type-heading mt-2 inline-block text-2xl hover:underline hover:decoration-1 hover:underline-offset-4">
                {next.title}
              </Link>
              <p className="mt-2 max-w-prose text-[0.9375rem] text-graphite">{next.kind}, {next.period}</p>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* ─── Content blocks ───────────────────────────────────────────────────────── */

export function CaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <h2 id={id} className="type-heading border-t border-rule pt-4 text-[1.5rem] sm:text-[1.75rem]">
        {title}
      </h2>
      <div className="prose-body mt-5">{children}</div>
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="type-heading !mt-8 text-lg">{children}</h3>;
}

export interface Column<T> {
  key: keyof T;
  label: string;
  emphasis?: boolean;
}

/** Plain data table; scrolls sideways on narrow screens rather than squashing. */
export function DataTable<T extends Record<string, ReactNode>>({
  columns,
  rows,
  caption,
  note,
}: {
  columns: Column<T>[];
  rows: T[];
  caption: string;
  note?: ReactNode;
}) {
  return (
    <figure className="!mt-6">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-ink">
              {columns.map((c) => (
                <th key={String(c.key)} scope="col" className="type-label py-2.5 pr-5 font-normal">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-rule align-top">
                {columns.map((c, j) =>
                  j === 0 ? (
                    <th key={String(c.key)} scope="row" className="py-3 pr-5 font-semibold text-ink">
                      {row[c.key]}
                    </th>
                  ) : (
                    <td key={String(c.key)} className={`py-3 pr-5 ${c.emphasis ? 'font-semibold text-ink' : 'text-graphite'}`}>
                      {row[c.key]}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <figcaption className="mt-3 text-[0.8125rem] text-quiet">{note}</figcaption>}
    </figure>
  );
}

/** A list of titled points: decisions, challenges, lessons. */
export function Points({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <dl className="!mt-6 border-t border-rule">
      {items.map((it) => (
        <div key={it.title} className="grid gap-1 border-b border-rule py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
          <dt className="font-semibold text-ink">{it.title}</dt>
          <dd className="text-[0.9375rem] leading-relaxed text-graphite">{it.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A real sequence: workflow steps or ordered checks. */
export function Steps({ items }: { items: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="!mt-6 space-y-0 border-t border-rule">
      {items.map((it, i) => (
        <li key={it.title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-b border-rule py-3.5">
          <span className="tabular text-quiet">{i + 1}.</span>
          <p className="!max-w-none text-[0.9375rem]">
            <span className="font-semibold text-ink">{it.title}.</span>{' '}
            <span className="text-graphite">{it.body}</span>
          </p>
        </li>
      ))}
    </ol>
  );
}

export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <figure className="!mt-6">
      <pre className="code-block" tabIndex={0} aria-label={label}>
        <code>{code}</code>
      </pre>
      <figcaption className="mt-2 text-[0.8125rem] text-quiet">{label}</figcaption>
    </figure>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="!mt-6 border-l-2 border-ink bg-panel px-4 py-3 text-[0.9375rem] text-graphite">
      {children}
    </div>
  );
}

/* ─── Architecture diagram ─────────────────────────────────────────────────── */

export interface DiagramStage {
  title: string;
  nodes: { label: string; detail?: string; status?: 'warn' }[];
}

/**
 * Left-to-right system diagram built from boxes and connectors in HTML, so it
 * reflows into a top-to-bottom flow on small screens and stays readable.
 */
export function Diagram({
  stages,
  base,
  caption,
}: {
  stages: DiagramStage[];
  base?: string;
  caption: string;
}) {
  return (
    <figure className="!mt-6">
      <div className="border border-ink bg-panel p-4 sm:p-5">
        <ol className="grid gap-1 lg:grid-flow-col lg:auto-cols-fr lg:gap-0">
            {stages.map((stage, i) => (
              <li key={stage.title} className="relative flex flex-col lg:flex-row">
                <div className="flex-1">
                  <p className="type-label mb-2">{stage.title}</p>
                  <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {stage.nodes.map((n) => (
                      <li key={n.label} className="border border-ink bg-sheet px-2.5 py-2">
                        {/^[a-z_]+$/.test(n.label) ? (
                          // Code identifier: mono, and allowed to break only after underscores.
                          <p className="font-mono text-[0.8125rem] leading-snug text-ink">
                            {n.label.split('_').map((part, k, all) => (
                              <span key={k}>
                                {part}
                                {k < all.length - 1 && (
                                  <>
                                    _<wbr />
                                  </>
                                )}
                              </span>
                            ))}
                          </p>
                        ) : (
                          <p className="text-[0.875rem] font-semibold leading-snug text-ink [overflow-wrap:anywhere]">
                            {n.label}
                          </p>
                        )}
                        {n.detail && <p className="mt-0.5 text-[0.8125rem] leading-snug text-graphite [overflow-wrap:anywhere]">{n.detail}</p>}
                        {n.status === 'warn' && (
                          <p className="mt-1 flex items-center gap-1.5 text-[0.75rem] text-warn">
                            <span className="lamp lamp-warn" aria-hidden="true" /> In rollout
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < stages.length - 1 && (
                  <div aria-hidden="true" className="flex items-center justify-center py-1 text-ink lg:w-8 lg:items-start lg:py-0 lg:pt-[2.6rem]">
                    <svg width="20" height="20" viewBox="0 0 20 20" className="rotate-90 lg:rotate-0">
                      <path d="M2 10 H16 M11 5 L16 10 L11 15" fill="none" stroke="currentColor" strokeWidth="1.25" />
                    </svg>
                  </div>
                )}
              </li>
            ))}
        </ol>
        {base && (
          <div className="mt-4 border border-dashed border-line px-3 py-2 text-center text-[0.8125rem] text-graphite">
            {base}
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-[0.8125rem] text-quiet">{caption}</figcaption>
    </figure>
  );
}
