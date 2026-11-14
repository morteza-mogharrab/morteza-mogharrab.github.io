import { SectionHeader } from '@/components/ui/SectionHeader';
import { CERTIFICATIONS, EDUCATION } from '@/lib/experience';

const SKILLS = [
  { group: 'Backend and data', items: 'Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL, Java Spring Boot, REST, GraphQL' },
  { group: 'Frontend and mobile', items: 'React, TypeScript, Tailwind, React Native' },
  {
    group: 'AI and retrieval',
    items:
      'LangChain and LangGraph, RAG pipelines, Text-to-SQL, vector search (Weaviate, Qdrant, ChromaDB), OpenAI, Anthropic, Perplexity, Ollama, Tesseract OCR',
  },
  { group: 'Infrastructure', items: 'AWS (VPC, EC2, ELB, RDS, S3, Route 53), Docker, Nginx, CI/CD, Azure AD single sign-on' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-page px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHeader id="about-title" title="About" />
      <div className="mt-10 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="max-w-prose space-y-5 text-graphite">
          <p className="text-lg leading-relaxed text-ink sm:text-xl sm:leading-relaxed">
            I&apos;m Mort. I take an operational bottleneck that costs a team real time, learn the
            business logic behind it, and ship the system that removes it — then keep it running.
          </p>
          <p>
            At Entrek Engineering I&apos;m building the firm&apos;s whole platform: architecture,
            frontend, backend, AI pipelines, database and cloud. Before that I built domain-specific
            AI agents as an independent developer, and worked across the full stack of a social
            platform at Piko Digital as it grew past 1,000 daily users.
          </p>
          <p>
            I&apos;m comfortable owning the whole lifecycle, from first commit to a deployed system
            with real users, and I don&apos;t need perfect requirements to start.
          </p>
          <p>
            Outside software, I&apos;ve spent years as a community music director and have played
            piano and synthesizer since my teens. In 2025 the University of Alberta recognised my
            volunteer work with elderly and disabled communities with its Graduate Community
            Engagement Award.
          </p>
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="type-heading text-lg">Skills</h3>
            <dl className="mt-3 border-t border-ink">
              {SKILLS.map((s) => (
                <div key={s.group} className="border-b border-rule py-3">
                  <dt className="text-[0.9375rem] font-semibold">{s.group}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-graphite">{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="type-heading text-lg">Education and certification</h3>
            <ul className="mt-3 border-t border-ink">
              {EDUCATION.map((e) => (
                <li key={e.degree} className="border-b border-rule py-3 text-[0.9375rem]">
                  <p className="font-semibold">
                    {e.degree}, {e.specialization}
                  </p>
                  <p className="mt-1 text-graphite">
                    {e.school}, {e.period}. GPA {e.gpa}.
                  </p>
                  {e.award && <p className="mt-1 text-graphite">{e.award}</p>}
                </li>
              ))}
              {CERTIFICATIONS.map((c) => (
                <li key={c.name} className="border-b border-rule py-3 text-[0.9375rem]">
                  <p className="font-semibold">{c.name}</p>
                  <p className="mt-1 text-graphite">
                    {c.issuer}, issued {c.issued}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
