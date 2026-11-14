import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { FadeIn } from '@/components/ui/FadeIn';
import { TechPill } from '@/components/ui/TechPill';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Entrek Engineering Platform — Morteza Mogharrab',
  description:
    'Case study: AI-integrated operations and knowledge platform for a Calgary oil and gas engineering firm — RAG, Text-to-SQL, P&ID copilot, automated reports, bid automation and industry intelligence, deployed on AWS.',
  alternates: { canonical: '/projects/entrek' },
  openGraph: {
    title: 'Entrek Engineering Platform — Morteza Mogharrab',
    description:
      'Case study: AI-integrated operations and knowledge platform for a Calgary oil and gas engineering firm — RAG, Text-to-SQL, P&ID copilot, automated reports, bid automation and industry intelligence, deployed on AWS.',
    url: '/projects/entrek',
    type: 'article',
    images: ['/og-image.png'],
  },
};

const MODULES = [
  { module: 'Knowledge Base', functionality: 'Multi-modal document ingestion, citation-grounded chat, Text-to-SQL', ai: '✓ Graph RAG + Reranking + Text-to-SQL' },
  { module: 'Report Studio', functionality: 'DBM rewriting, revision, DOCX/PDF export', ai: '✓ DBM rewriting engine' },
  { module: 'Projects', functionality: 'Project lifecycle, status, deliverables', ai: '✓ PIF extraction' },
  { module: 'Procurement', functionality: 'Purchase orders, shipping, vendor quotes', ai: '✓ PO extraction' },
  { module: 'Bid Spread', functionality: 'Vendor proposals, comparison tables, leveling', ai: '✓ Proposal extraction + leveling' },
  { module: 'Invoices', functionality: 'Invoice management, approval workflows', ai: '✓ Invoice extraction' },
  { module: 'Field Tickets', functionality: 'Field operations documentation', ai: '✓ Field ticket extraction' },
  { module: 'Cost Codes', functionality: 'Project cost structure, client mappings', ai: '✓ AI categorization' },
  { module: 'Budget', functionality: 'Budget tracking, burn charts, reporting', ai: '✓ Budget extraction' },
  { module: 'P&ID Copilot', functionality: 'Engineering drawing analysis, topology, safety audits', ai: '✓ LLM agent' },
  { module: 'Industry Intelligence', functionality: 'Client & competitor watch list, briefings, opportunity pipeline, trends, entity directory', ai: '✓ LLM web research + RAG assistant' },
  { module: 'Clients', functionality: 'Client relationship management', ai: '—' },
  { module: 'Vendors', functionality: 'Vendor registry, document vault', ai: '—' },
  { module: 'Documents', functionality: 'Hierarchical folder system, document-level access', ai: '—' },
  { module: 'Dashboard', functionality: 'KPIs, financial charts, activity feed', ai: '—' },
  { module: 'Meeting Minutes', functionality: 'Rich text editor, PDF/DOCX export', ai: '—' },
  { module: 'Users', functionality: 'Admin management, Microsoft SSO, RBAC', ai: '—' },
];

const METRICS = [
  { value: String(MODULES.length), label: 'Feature modules' },
  { value: '6', label: 'AI extraction pipelines' },
  { value: '2 days → <1 hr', label: 'Bid leveling per package' },
  { value: '2 days → 2 hrs', label: 'DBM first draft' },
  { value: 'SSO + RBAC', label: 'Azure AD, feature & document level' },
];

const LEARNINGS = [
  {
    title: 'asyncio.gather() is the right tool for batch AI processing',
    body: 'Sequential page processing for a 70-page document takes ~75 seconds. Concurrent batch processing takes ~25 seconds. The math is simple; the implementation requires careful error handling per batch so one page failure doesn\'t fail the entire document.',
  },
  {
    title: 'Feature flags at build time are underused',
    body: 'Injecting feature flags as Docker build arguments means the same codebase powers staging and production with different feature sets. No runtime flag storage, no configuration service, no additional complexity.',
  },
  {
    title: 'AI engines should be completely isolated from business logic',
    body: 'A bug in proposal_engine.py cannot affect bid_spread_router.py because they\'re in separate packages with no shared state. This isolation took discipline to maintain — the temptation to share utility functions is constant. The discipline pays off when debugging at 11pm.',
  },
  {
    title: 'Defensive merging matters for multi-page documents',
    body: 'A 70-page proposal might have the vendor name on page 1 and the total price on page 47. The merge strategy was designed after observing how information distributes across real documents. Generic "take first batch" strategies fail in practice.',
  },
  {
    title: 'Make the model cite, then check the citations in code',
    body: 'Every briefing, trend note and answer in the intelligence module must cite the ids of the findings it used. Code verifies each id against what was actually retrieved and drops anything it cannot match, so a confident-sounding sentence with no source never reaches an executive.',
  },
  {
    title: 'Agents need structure and unstructured data in one loop',
    body: 'Engineering questions rarely live in one place: the numbers are in a database, the reasoning is in a document. Giving one agent both a Text-to-SQL tool and a citation-grounded retrieval tool, with multi-hop reasoning to combine them, answers questions neither could alone.',
  },
];

const OUTCOMES = [
  { metric: 'Knowledge retrieval', before: 'Searching SharePoint and OneDrive folders', after: 'Citation-grounded AI chat', saved: '~20 min → <1 min per question' },
  { metric: 'Data questions', before: 'Ad hoc Excel digging', after: 'Text-to-SQL agent across databases and documents', saved: 'Hours → minutes' },
  { metric: 'Bid evaluation', before: 'Multiple Excel spreadsheets', after: 'Unified comparison with leveling assist', saved: '~2 days → <1 hr per package' },
  { metric: 'Technical reports', before: 'Manual DBM rewrites in Word', after: 'AI rewriting + Report Studio with DOCX/PDF export', saved: '~2 days → ~2 hrs per first draft' },
  { metric: 'Engineering drawings', before: 'Static PDF/DXF', after: 'Queryable via LLM agent', saved: '~3 hrs → <10 min per equipment list' },
  { metric: 'Market intelligence', before: 'Ad hoc web searches and newsletters', after: 'Weekly briefings, opportunity pipeline and trend alerts', saved: '~6 hrs/week automated' },
  { metric: 'Cost reporting', before: 'Consolidating spreadsheets by hand', after: 'Dashboard with real-time financial burn charts', saved: '~1 day → live' },
  { metric: 'Invoice processing', before: 'Manual data entry', after: 'AI extraction in < 30 seconds', saved: '~10 min → <30 s per invoice' },
  { metric: 'Procurement tracking', before: 'Excel + Outlook threads', after: 'Unified PO system with AI extraction', saved: 'One source of truth' },
  { metric: 'Field documentation', before: 'Paper forms', after: 'Digital with AI extraction', saved: 'No re-keying' },
  { metric: 'Document storage', before: 'Email attachments', after: 'Hierarchical vault with search and access control', saved: 'One searchable vault' },
];

const ADR = [
  {
    q: 'Why Feature-Sliced Design?',
    a: 'Each module needed to be independently deployable, independently testable, and independently understandable. When a bug appears in bid_spread, I need to know it cannot cascade into invoice behavior. FSD enforces this at the filesystem level.',
  },
  {
    q: 'Why FastAPI over Django/Flask?',
    a: 'AsyncIO is mandatory for concurrent AI extraction. Django\'s sync-first architecture would have required workarounds for asyncio.gather(). FastAPI with async endpoint handlers is the correct tool.',
  },
  {
    q: 'Why Alembic for migrations?',
    a: 'A system this complex requires migration tracking. Alembic\'s version-controlled schema changes are non-negotiable for a production system with real data. Dropping and recreating tables is not an option once Entrek has operational data.',
  },
  {
    q: 'Why not a task queue for AI extraction?',
    a: 'The documents are small enough that asyncio.gather() within a single request lifecycle provides sufficient concurrency. A task queue adds operational complexity — Redis, worker processes, monitoring — without meaningful benefit at current scale. Explicit decision to revisit as volume grows.',
  },
  {
    q: 'Then why does the intelligence module use a job queue?',
    a: 'Its work is different: scheduled research runs, briefings and weekly trend reports that take minutes, must survive restarts and must stop when a monthly AI budget is spent. A small job table in the existing PostgreSQL database, read by one worker process, gives retries, scheduling and a cost ledger without adding Redis or a second datastore.',
  },
  {
    q: 'Why no vector database for the research assistant?',
    a: 'The module will live inside a larger application whose database it does not own, so adding pgvector or a separate vector store was off the table. Embeddings are stored as plain float arrays and scored in code over a pre-filtered pool, combined with PostgreSQL full-text search. At this data volume, hybrid ranking in code is fast enough and keeps deployment simple.',
  },
  {
    q: 'Why Microsoft SSO with two levels of RBAC?',
    a: 'The firm already lives in Microsoft 365, so Azure AD sign-in removes a second set of credentials. Feature-level RBAC controls which modules a person can use; document-level RBAC controls which files they can see. Engineering and commercial documents have different audiences, so one layer was not enough.',
  },
];

export default function EntrekPage() {
  return (
    <>
      <Nav />
      <main id="main" className="pt-20 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back nav */}
          <FadeIn direction="none">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-12"
            >
              <ArrowLeft size={14} />
              Back to Portfolio
            </Link>
          </FadeIn>

          {/* Header */}
          <FadeIn>
            <div className="flex flex-wrap gap-2 mb-6">
              {['Flagship', 'Full-Stack', 'Industrial AI', 'Confidential'].map((b) => (
                <span
                  key={b}
                  className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] border border-[var(--border-subtle)] rounded-full px-2.5 py-0.5"
                >
                  {b}
                </span>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] mb-4">
              Entrek Engineering
              <br />
              Operations & AI Platform
            </h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              AI-integrated operations and knowledge platform for a Calgary oil and gas EPCM firm —
              enterprise RAG with Text-to-SQL, P&amp;ID copilot, automated engineering reports,
              procurement and bid automation, industry intelligence, and a full-stack operations
              portal. Built from an empty repository and deployed on AWS. Ongoing.
            </p>
          </FadeIn>

          {/* Metrics */}
          <FadeIn delay={0.1}>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 my-10">
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                >
                  <div className="text-lg font-semibold text-[var(--text-primary)] tracking-tight whitespace-nowrap">
                    {m.value}
                  </div>
                  <div className="text-xs text-[var(--text-tertiary)] mt-1 leading-tight">{m.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Confidentiality banner */}
          <FadeIn delay={0.15}>
            <div className="border-l-2 border-[var(--border-default)] pl-4 py-1 my-8">
              <p className="text-sm text-[var(--text-tertiary)]">
                Confidential internal system. Architecture, technical decisions, and measurable
                outcomes are documented below. Screenshots and source code are not publicly
                available due to enterprise security requirements.
              </p>
            </div>
          </FadeIn>

          {/* Overview */}
          <FadeIn delay={0.2}>
            <SectionDivider number="01" title="Project Overview" />
            <div className="space-y-4 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                Entrek Engineering Ltd. is a Calgary-based oil and gas engineering and project
                management firm. Before this system, operations ran on Microsoft 365: Excel
                workbooks, Outlook threads, and files spread across SharePoint and OneDrive.
                Projects, vendors, clients, procurement, field tickets, invoices, and bid
                evaluations were managed without a unified platform, and much of the work was
                re-keying data from one document into another.
              </p>
              <p>
                I&apos;m building their technical platform from zero — architecture, frontend,
                backend, database, AI integration, DevOps, and cloud deployment — as the
                engineer responsible for the system end to end.
              </p>
              <p>
                The result so far: a production multi-module web platform on AWS with a
                React/TypeScript frontend, FastAPI/Python backend, PostgreSQL database, Microsoft
                SSO with role-based access control, an enterprise RAG knowledge base with
                Text-to-SQL, an AI report-writing engine, an industry intelligence module, and six
                integrated AI extraction pipelines. Tasks that took days, such as leveling a bid or
                drafting a design basis memo, now take hours. It continues to grow as new
                workflows move onto it.
              </p>
            </div>
          </FadeIn>

          {/* Architecture */}
          <FadeIn delay={0.05}>
            <SectionDivider number="02" title="System Architecture" />
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  label: 'Frontend',
                  content: `React 19 · TypeScript · Vite · Tailwind CSS\nZustand · TanStack Query · Zod · React Hook Form\nRecharts · Framer Motion · Feature-Sliced Design\nReport Studio (interactive report editor)`,
                },
                {
                  label: 'Backend',
                  content: `Python 3.12 · FastAPI · SQLAlchemy 2.0 · Alembic · Pydantic\nPostgreSQL (AWS RDS) · JWT authentication\nMicrosoft SSO (Azure AD) · feature + document-level RBAC\nAWS S3 (file storage) · APScheduler (notifications)\nPostgreSQL job queue + worker (intelligence module)`,
                },
                {
                  label: 'AI & Document Processing',
                  content: `OpenAI GPT-4 Vision · AsyncOpenAI · asyncio.gather()\nLangChain / LangGraph agents · Graph retrieval · LLM reranking\nText-to-SQL reasoning engine\nPerplexity Sonar (web research) · hybrid full-text + vector search\nTesseract OCR · LibreOffice · ODA SDK (DXF/CAD)\npdfplumber · python-docx · pdf2image`,
                },
                {
                  label: 'Infrastructure',
                  content: `AWS EC2 · AWS RDS PostgreSQL · AWS S3 · Route 53 · VPC\nDocker + Docker Compose · Nginx · Let's Encrypt TLS 1.3\nSeparate staging + production environments\nFeature flags via Vite build arguments`,
                },
              ].map((block) => (
                <div
                  key={block.label}
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                >
                  <p className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] mb-3">
                    {block.label}
                  </p>
                  <pre className="text-xs text-[var(--text-secondary)] whitespace-pre-wrap font-mono leading-relaxed">
                    {block.content}
                  </pre>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Domain Modules */}
          <FadeIn delay={0.05}>
            <SectionDivider number="03" title="Domain Modules" />
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">Module</th>
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">Core Functionality</th>
                    <th className="text-left py-3 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">AI Engine</th>
                  </tr>
                </thead>
                <tbody>
                  {MODULES.map((row) => (
                    <tr key={row.module} className="border-b border-[var(--border-subtle)]">
                      <td className="py-3 pr-6 text-[var(--text-primary)] font-medium whitespace-nowrap">{row.module}</td>
                      <td className="py-3 pr-6 text-[var(--text-secondary)]">{row.functionality}</td>
                      <td className="py-3 font-mono text-xs text-[var(--text-tertiary)] whitespace-nowrap">{row.ai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          {/* AI Document Extraction */}
          <FadeIn delay={0.05}>
            <SectionDivider number="04" title="AI Document Extraction Architecture" />
            <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-4">
              The most technically demanding aspect of the system. Six separate AI engines handle
              different document types — each with identical architectural patterns but tuned for
              different schemas and document characteristics.
            </p>
            <CodeBlock
              code={`# Concurrent batch processing — 70-page document in ~25s instead of ~75s
async def extract_document(file_path: str) -> dict:
    pages = await load_and_preprocess_pages(file_path)

    # Preprocessing pipeline per page:
    # 1. Orientation correction (pytesseract OSD)
    # 2. Contrast enhancement + sharpening + upscaling
    # 3. Send to GPT-4 Vision

    batches = [pages[i:i+20] for i in range(0, len(pages), 20)]

    # All batches processed concurrently
    results = await asyncio.gather(
        *[process_batch(batch) for batch in batches]
    )

    # Intelligent merge: first-non-null wins for core fields,
    # last-non-null for equipment attributes
    return merge_results(results)`}
            />
            <p className="text-base text-[var(--text-secondary)] leading-relaxed mt-4">
              Retry logic: 3-attempt exponential backoff on both JSON parse errors and OpenAI API
              errors. Force-JSON response format prevents free-text deviation. Intelligent result
              merging handles multi-page documents where fields span pages.
            </p>
          </FadeIn>

          {/* P&ID Copilot */}
          <FadeIn delay={0.05}>
            <SectionDivider number="05" title="P&ID Intelligence Copilot" />
            <div className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                Parses DXF CAD files (engineering process-and-instrumentation diagrams) with
                deterministic geometry extraction, maps equipment topology, and runs an LLM agent
                over the extracted data for process safety audits, equipment inventory, and Q&A.
                Keeping the parsing deterministic means the agent reasons over facts, not guesses.
              </p>
              <p>
                <span className="text-[var(--text-primary)]">Pipeline:</span> DXF → geometry
                extraction → equipment classification → topology graph → LLM agent → structured
                output.
              </p>
            </div>
          </FadeIn>

          {/* Enterprise RAG + Text-to-SQL */}
          <FadeIn delay={0.05}>
            <SectionDivider number="06" title="Enterprise AI Knowledge Base & Text-to-SQL" />
            <div className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                A multi-modal ingestion pipeline processes CAD, Excel, PPTX, PDFs, and Vision
                inputs into a structured semantic index, with graph-based retrieval and LLM
                reranking on top.
              </p>
              <p>
                <span className="text-[var(--text-primary)]">Document pipeline:</span> format-aware
                chunking → embedding → graph-based retrieval → LLM reranking → multi-hop reasoning
                → citation-grounded AI chat.
              </p>
              <p>
                <span className="text-[var(--text-primary)]">Text-to-SQL:</span> a reasoning engine
                lets agents query the structured relational database and pull context from
                unstructured documents in the same conversation, combining both through multi-hop
                reasoning. Answers stay grounded in exact source citations from the firm&apos;s
                historical project documents and regulatory directives.
              </p>
            </div>
          </FadeIn>

          {/* Automated Engineering Reports */}
          <FadeIn delay={0.05}>
            <SectionDivider number="07" title="Automated Engineering Reports (DBM)" />
            <div className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                An AI-driven Design Basis Memorandum (DBM) rewriting engine paired with an
                interactive Report Studio frontend. Engineers generate a report, revise sections
                with AI assistance, and export the finished document as DOCX or PDF.
              </p>
              <p>
                <span className="text-[var(--text-primary)]">Flow:</span> source material →
                AI rewriting engine → interactive revision in Report Studio → DOCX / PDF export.
              </p>
            </div>
          </FadeIn>

          {/* Industry Intelligence */}
          <FadeIn delay={0.05}>
            <SectionDivider number="08" title="Industry Intelligence Platform" />
            <div className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                Business development used to mean someone searching the web and reading
                newsletters between projects. The intelligence module watches a list of clients,
                competitors, and projects on a schedule, using LLM web research and summaries of
                industry videos, and turns what it finds into scored, de-duplicated findings
                grouped by real-world event.
              </p>
              <p>
                <span className="text-[var(--text-primary)]">On top of the findings:</span>{' '}
                executive briefings, an opportunity pipeline with owners and next actions, weekly
                trend detection against an eight-week baseline, an entity directory that links
                every mention of a project, company, or person across sources, and an
                &ldquo;Ask&rdquo; assistant that answers questions with hybrid full-text and vector
                retrieval and cites every claim.
              </p>
              <p>
                <span className="text-[var(--text-primary)]">Guardrails:</span> per-feature monthly
                AI budgets with a usage ledger, citation checks in code, and rate limits, so the
                cost and the accuracy stay predictable.
              </p>
            </div>
          </FadeIn>

          {/* Infrastructure */}
          <FadeIn delay={0.05}>
            <SectionDivider number="09" title="Security & Multi-Environment Infrastructure" />
            <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-4">
              Authentication runs through Microsoft SSO (Azure AD), with granular feature-level
              and document-level role-based access control layered on top.
            </p>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              Production and staging environments with complete isolation — separate EC2 instances,
              separate RDS databases, separate S3 buckets. Feature flags injected at Docker build
              time mean the same codebase powers both environments with different feature sets.
              Nginx configured with TLS 1.2/1.3, gzip compression, 600s proxy timeouts for AI
              operations, and 200MB client body size for document uploads.
            </p>
          </FadeIn>

          {/* ADR */}
          <FadeIn delay={0.05}>
            <SectionDivider number="10" title="Architecture Decision Record" />
            <div className="space-y-4">
              {ADR.map((item, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                >
                  <p className="text-sm font-medium text-[var(--text-primary)] mb-2">{item.q}</p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Outcomes */}
          <FadeIn delay={0.05}>
            <SectionDivider number="11" title="Before & After" />
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">Area</th>
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">Before</th>
                    <th className="text-left py-3 pr-6 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">After</th>
                    <th className="text-left py-3 text-xs uppercase tracking-wide text-[var(--text-tertiary)] font-normal">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {OUTCOMES.map((row) => (
                    <tr key={row.metric} className="border-b border-[var(--border-subtle)] align-top">
                      <td className="py-3 pr-6 text-[var(--text-primary)] font-medium whitespace-nowrap">{row.metric}</td>
                      <td className="py-3 pr-6 text-[var(--text-tertiary)] min-w-[10rem]">{row.before}</td>
                      <td className="py-3 pr-6 text-[var(--text-secondary)] min-w-[12rem]">{row.after}</td>
                      <td className="py-3 text-[var(--text-primary)] font-medium min-w-[9rem]">{row.saved}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[var(--text-tertiary)] mt-3">
              Time figures are estimates from typical task durations before and after each
              workflow moved onto the platform.
            </p>
          </FadeIn>

          {/* Learnings */}
          <FadeIn delay={0.05}>
            <SectionDivider number="12" title="Engineering Learnings" />
            <div className="grid md:grid-cols-2 gap-4">
              {LEARNINGS.map((item, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                >
                  <p className="text-sm font-medium text-[var(--text-primary)] mb-2 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Summary cards */}
          <FadeIn delay={0.05}>
            <div className="grid md:grid-cols-3 gap-4 mt-16">
              {[
                {
                  title: 'Full-stack scope',
                  body: 'Architecture, frontend, backend, AI pipelines, database, infrastructure, and DevOps — designed and built as one coherent system.',
                },
                {
                  title: 'Production infrastructure',
                  body: 'AWS EC2, RDS, S3, Route 53 with separate staging and production environments, Microsoft SSO, TLS 1.3, Docker, and health checks.',
                },
                {
                  title: 'Industrial domain depth',
                  body: 'Built for oil and gas EPCM operations — bid spreads, field tickets, procurement, P&ID drawings, design basis reports. The domain knowledge is inseparable from the technical execution.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                >
                  <p className="text-sm font-medium text-[var(--text-primary)] mb-2">{card.title}</p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{card.body}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Tech stack pills */}
          <FadeIn delay={0.05}>
            <div className="mt-12 pt-8 border-t border-[var(--border-subtle)]">
              <p className="font-mono text-xs tracking-widest uppercase text-[var(--text-tertiary)] mb-4">
                Full Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query',
                  'Python 3.12', 'FastAPI', 'SQLAlchemy 2.0', 'Alembic', 'Pydantic',
                  'OpenAI GPT-4 Vision', 'Perplexity Sonar', 'LangChain', 'LangGraph', 'Graph Retrieval', 'Text-to-SQL', 'Hybrid Search',
                  'Tesseract OCR', 'ezdxf', 'Azure AD SSO', 'RBAC',
                  'PostgreSQL', 'AWS EC2', 'AWS RDS', 'AWS S3', 'Route 53',
                  'Docker', 'Nginx', 'TLS 1.3',
                ].map((tag) => (
                  <TechPill key={tag} label={tag} />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </main>
      <Footer />
    </>
  );
}

// ─── Shared helpers ───────────────────────────────────────────────────────────

function SectionDivider({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5 mt-14">
      <span className="font-mono text-sm text-[var(--text-tertiary)]">{number}</span>
      <div className="h-px w-8 bg-[var(--border-default)]" />
      <h2 className="text-lg font-medium text-[var(--text-primary)]">{title}</h2>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-[var(--code-bg)] border border-[var(--code-border)] rounded-lg p-5 overflow-x-auto my-4">
      <code className="font-mono text-sm text-[var(--code-text)] whitespace-pre">{code}</code>
    </pre>
  );
}
