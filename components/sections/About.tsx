import { FadeIn } from '@/components/ui/FadeIn';
import { SectionHeader } from '@/components/ui/SectionHeader';

const STACK_GROUPS = [
  {
    label: 'Frontend & Mobile',
    items: 'React · React Native · TypeScript',
  },
  {
    label: 'Backend & APIs',
    items: 'Python · FastAPI · Java Spring Boot · PostgreSQL · REST · GraphQL',
  },
  {
    label: 'AI & Data',
    items:
      'LangChain / LangGraph · RAG Pipelines · Text-to-SQL · Vector Databases (Weaviate · Qdrant · ChromaDB) · OpenAI · Anthropic · Tesseract OCR',
  },
  {
    label: 'Infrastructure',
    items: 'AWS (VPC · EC2 · ELB · RDS · S3 · Route 53) · Docker · Nginx · Alembic · CI/CD',
  },
];

const PARAGRAPHS = [
  "I build AI systems that turn messy operational work into production software. I'm Mort — a software architect in Calgary, focused on AI-powered platforms for Alberta's engineering and industrial sectors.",
  "At Entrek Engineering, I'm building the firm's entire technical platform from an empty repository: RAG knowledge bases over CAD, Excel, and PDF documents, a Text-to-SQL engine, a P&ID copilot that automates process safety audits, procurement and bid-spread automation, automated engineering reports, and a full-stack operations portal for field tickets and project financials. It's all deployed on AWS with Microsoft SSO and role-based access control.",
  "Before that, I built domain-specific AI agents as an independent developer, including a compliance agent that cut audit cycles from 2 hours to 30 seconds. At Piko Digital, I worked across the full stack of a core platform (Spring Boot microservices, React and React Native, PostgreSQL, GraphQL) and helped scale it to 1,000+ daily active users. I hold a Master's in Computing Science from the University of Alberta (4.0 GPA).",
  "What I'm best at is taking an ambiguous operational bottleneck, learning the business logic deeply, and shipping a production-grade system that replaces manual work. I'm comfortable owning the whole lifecycle, from first commit to deployed enterprise system, and I don't need perfect requirements to start.",
  "Outside of software: I've spent years as a community music director, played piano and synthesizer since I was a teenager, and received the University of Alberta's Graduate Community Engagement Award in 2025 for volunteer work with elderly and disabled communities. Some things matter more than shipping velocity.",
];

export function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn>
          <SectionHeader number="01" label="About" headline="I build software. I build it right." />
        </FadeIn>

        <div className="grid md:grid-cols-[1fr_280px] gap-12 md:gap-16 mt-12">
          {/* Left: body copy */}
          <div className="space-y-5">
            {PARAGRAPHS.map((p, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">{p}</p>
              </FadeIn>
            ))}
          </div>

          {/* Right: tech stack + recognition */}
          <FadeIn delay={0.1} className="space-y-6">
            {STACK_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] mb-2">
                  {group.label}
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {group.items}
                </p>
              </div>
            ))}

            {/* Recognition */}
            <div className="mt-8 pt-8 border-t border-[var(--border-subtle)]">
              <p className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] mb-2">
                Recognition
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                Graduate Community Engagement Award
              </p>
              <p className="text-xs text-[var(--text-tertiary)] mt-1">
                University of Alberta · Mar 2025
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
