import Link from 'next/link';
import { SectionHeader } from '@/components/ui/SectionHeader';

const CAPABILITIES = [
  {
    title: 'Operational platforms',
    body: 'Full-stack systems that replace manual, document-heavy workflows: budgets and cost codes, procurement, field tickets, invoices and dashboards, behind single sign-on with role-based access.',
    proof: [
      { label: 'Entrek platform', href: '/projects/entrek' },
      { label: 'Piko Digital', href: '/projects/piko' },
    ],
  },
  {
    title: 'Document intelligence',
    body: 'Extraction pipelines that turn scanned PDFs, vendor proposals and engineering drawings into validated, structured records, with retries, schema checks and cost control.',
    proof: [
      { label: 'Entrek platform', href: '/projects/entrek' },
      { label: 'Extraction pipeline', href: '/projects/llm-pipeline' },
    ],
  },
  {
    title: 'Retrieval and agents',
    body: 'Question answering over a company’s own records with citations, Text-to-SQL over its databases, and tool-using agents that carry out a workflow rather than just describe it.',
    proof: [
      { label: 'Entrek platform', href: '/projects/entrek' },
      { label: 'AER compliance agent', href: '/projects/aer-agent' },
    ],
  },
  {
    title: 'Delivery to production',
    body: 'Architecture through deployment and upkeep: AWS, Docker, schema migrations, separate staging and production, and the guardrails that keep AI cost and accuracy predictable.',
    proof: [{ label: 'Entrek platform', href: '/projects/entrek' }],
  },
];

export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="mx-auto max-w-page px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHeader
        id="capabilities-title"
        title="What I build"
        intro="I start from the operational problem — the re-keying, the searching, the spreadsheet nobody trusts — and own the software that removes it, end to end."
      />
      <dl className="mt-10 grid gap-x-12 sm:grid-cols-2">
        {CAPABILITIES.map((c) => (
          <div key={c.title} className="border-t border-rule py-6">
            <dt className="type-heading text-xl">{c.title}</dt>
            <dd className="mt-2 text-graphite">{c.body}</dd>
            <dd className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem]">
              <span className="text-quiet">Seen in</span>
              {c.proof.map((p) => (
                <Link key={p.href} href={p.href} className="link">
                  {p.label}
                </Link>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}