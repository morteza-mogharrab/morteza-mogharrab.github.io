import type { Metadata } from 'next';
import {
  CaseLayout,
  CaseSection,
  Callout,
  DataTable,
  Diagram,
  Points,
  SubHeading,
} from '@/components/ui/CaseStudy';
import { Status } from '@/components/ui/TitleBlock';
import { Estimate } from '@/components/ui/ProjectCard';
import { FEATURED } from '@/lib/projects';

const DESCRIPTION =
  'Case study: the AI-integrated operations and knowledge platform I build as the sole engineer at a Calgary oil and gas engineering firm — document extraction, cited search and Text-to-SQL, a P&ID copilot, report drafting, bid comparison and industry intelligence, deployed on AWS.';

export const metadata: Metadata = {
  title: 'Entrek Engineering platform',
  description: DESCRIPTION,
  alternates: { canonical: '/projects/entrek' },
  openGraph: {
    title: 'Entrek Engineering platform — Morteza Mogharrab',
    description: DESCRIPTION,
    url: '/projects/entrek',
    type: 'article',
    images: ['/og-image.png'],
  },
};

const TOC = [
  { id: 'problem', title: 'The problem' },
  { id: 'role', title: 'My role' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'modules', title: 'Modules' },
  { id: 'extraction', title: 'Document extraction' },
  { id: 'knowledge', title: 'Knowledge base and Text-to-SQL' },
  { id: 'pid', title: 'P&ID copilot' },
  { id: 'reports', title: 'Design basis reports' },
  { id: 'intelligence', title: 'Industry intelligence' },
  { id: 'security', title: 'Security and environments' },
  { id: 'decisions', title: 'Key decisions' },
  { id: 'outcomes', title: 'Impact' },
  { id: 'lessons', title: 'Lessons' },
];

const MODULES = [
  { module: 'Knowledge base', does: 'Multi-modal document ingestion, cited chat, Text-to-SQL', ai: 'Graph retrieval, reranking, Text-to-SQL' },
  { module: 'Report Studio', does: 'Design basis memo drafting, revision, DOCX and PDF export', ai: 'DBM rewriting engine' },
  { module: 'Projects', does: 'Project lifecycle, status, deliverables', ai: 'Project information form extraction' },
  { module: 'Procurement', does: 'Purchase orders, shipping, vendor quotes', ai: 'PO extraction' },
  { module: 'Bid spread', does: 'Vendor proposals, comparison tables, leveling', ai: 'Proposal extraction and leveling' },
  { module: 'Invoices', does: 'Invoice management and approval workflows', ai: 'Invoice extraction' },
  { module: 'Field tickets', does: 'Field operations documentation', ai: 'Field ticket extraction' },
  { module: 'Cost codes', does: 'Project cost structure and code mapping', ai: 'AI categorisation' },
  { module: 'Budget', does: 'Budget tracking, burn charts, reporting', ai: 'Budget extraction' },
  { module: 'P&ID copilot', does: 'Drawing analysis, topology, safety audits', ai: 'LLM agent over parsed drawings' },
  {
    module: 'Industry intelligence',
    does: 'Market monitoring, briefings, opportunity tracking, trends',
    ai: <Status tone="warn">LLM web research and cited assistant; in rollout</Status>,
  },
  { module: 'Clients', does: 'Client relationship management', ai: '—' },
  { module: 'Vendors', does: 'Vendor registry and document vault', ai: '—' },
  { module: 'Documents', does: 'Folder hierarchy with document-level access', ai: '—' },
  { module: 'Dashboard', does: 'KPIs, financial charts, activity feed', ai: '—' },
  { module: 'Meeting minutes', does: 'Rich-text editor, PDF and DOCX export', ai: '—' },
  { module: 'Users', does: 'Administration, single sign-on, role-based access', ai: '—' },
];

/* "Manual approach" describes typical industry practice, not the firm's internal operations. */
const OUTCOMES = [
  { area: 'Knowledge retrieval', before: 'Manual search across shared folders', after: 'Cited answers in chat', time: <>~20 min → under 1 min per question<Estimate /></> },
  { area: 'Bid evaluation', before: 'Manual spreadsheet comparison', after: 'One comparison with leveling assist', time: <>~2 days → under 1 hr per package<Estimate /></> },
  { area: 'Technical reports', before: 'Drafting design basis memos by hand', after: 'AI draft, revise in Report Studio, export', time: <>~2 days → ~2 hrs per first draft<Estimate /></> },
  { area: 'Engineering drawings', before: 'Static drawing files', after: 'Queryable through an LLM agent', time: <>~3 hrs → under 10 min per equipment list<Estimate /></> },
  { area: 'Cost reporting', before: 'Manual consolidation', after: 'Live dashboards with burn charts', time: <>~1 day → live<Estimate /></> },
  { area: 'Invoice processing', before: 'Manual data entry', after: 'AI extraction in under 30 seconds', time: <>~10 min → under 30 s per invoice<Estimate /></> },
  { area: 'Market intelligence', before: 'Ad hoc research', after: 'Weekly briefings and trend alerts', time: <>~6 hrs a week, once rolled out<Estimate /></> },
  { area: 'Procurement tracking', before: 'Manual tracking', after: 'One purchase-order system with extraction', time: 'One source of truth' },
  { area: 'Field documentation', before: 'Manual re-keying', after: 'Digital tickets with extraction', time: 'No re-keying' },
];

const EXTRACTION_STEPS = [
  {
    title: 'Preprocessing',
    body: 'Each page is orientation-corrected with OCR and enhanced for contrast and resolution before it reaches the vision model.',
  },
  {
    title: 'Concurrent batches',
    body: 'Pages are processed in parallel batches, so a 70-page document takes about 25 seconds instead of about 75.',
  },
  {
    title: 'Structured output',
    body: 'A forced JSON response format and validation stop free-text replies; each call retries three times with exponential backoff on both parse and API errors.',
  },
  {
    title: 'Merge rules',
    body: 'Results from every batch are merged with field-specific rules, because the same document can state a value on one page and refine it many pages later.',
  },
];

const DECISIONS = [
  {
    title: 'Feature-Sliced Design on the frontend',
    body: 'Each module had to be understandable and testable on its own. When a bug appears in the bid spread, I need to know it cannot cascade into invoices; the folder structure enforces that boundary.',
  },
  {
    title: 'FastAPI rather than Django or Flask',
    body: 'Concurrent AI extraction needs asyncio throughout. FastAPI’s async handlers make asyncio.gather() natural, where a sync-first framework would need workarounds.',
  },
  {
    title: 'Alembic migrations from day one',
    body: 'Once the firm has operational data, dropping and recreating tables is not an option. Version-controlled schema changes are what make continuous delivery safe.',
  },
  {
    title: 'No task queue for document extraction',
    body: 'Documents are small enough that asyncio.gather() inside one request gives enough concurrency. Redis and workers would add operations work with no benefit at current volume; this is to be revisited as volume grows.',
  },
  {
    title: 'A PostgreSQL job queue for industry intelligence',
    body: 'Research runs, briefings and weekly trend reports take minutes, must survive restarts and must stop when a monthly AI budget is spent. A job table in the existing database, read by one worker, gives retries, scheduling and a cost ledger without a second datastore.',
  },
  {
    title: 'No vector database for the research assistant',
    body: 'The module is designed to live inside a larger application whose database it does not own, so pgvector or a separate vector store was off the table. Embeddings are stored as float arrays and scored in code over a pre-filtered pool, combined with PostgreSQL full-text search.',
  },
  {
    title: 'Single sign-on with two levels of access control',
    body: 'Signing in with the accounts staff already use avoids a second set of credentials. Feature-level roles decide which modules a person can use; document-level roles decide which files they can see, because engineering and commercial documents have different audiences.',
  },
];

const LESSONS = [
  {
    title: 'asyncio.gather() is the right tool for batch AI work',
    body: 'A 70-page document takes about 75 seconds page by page and about 25 seconds in concurrent batches. The hard part is error handling per batch, so one bad page does not fail the whole document.',
  },
  {
    title: 'Merge rules come from real documents',
    body: 'A proposal might name the vendor on page 1 and the total on page 47. Field-specific merge rules came from studying how information is spread across real files, not from assumptions.',
  },
  {
    title: 'Keep AI engines apart from business logic',
    body: 'Extraction engines share no state with the modules that use their output, so a fault in one cannot cascade into another. Holding that line takes discipline, and it pays off when debugging late at night.',
  },
  {
    title: 'Make the model cite, then check the citations in code',
    body: 'Briefings, trend notes and answers must cite the findings they used. Code checks each id against what was retrieved and drops anything it cannot match, so an unsupported sentence never reaches a reader.',
  },
  {
    title: 'Agents need structured and unstructured data in one loop',
    body: 'Engineering questions rarely live in one place: the numbers are in a database, the reasoning is in a document. One agent with both a Text-to-SQL tool and a cited retrieval tool answers questions neither could alone.',
  },
  {
    title: 'Build-time feature flags are underused',
    body: 'Passing flags as Docker build arguments lets one codebase serve staging and production with different feature sets, with no runtime flag service to run.',
  },
];

export default function EntrekPage() {
  return (
    <CaseLayout
      project={FEATURED}
      lead={
        <p>
          At Entrek Engineering, a Calgary oil and gas EPCM firm, I build the company&apos;s operations
          and AI platform as its sole engineer: seventeen modules, six AI extraction engines, a
          knowledge base with cited answers and Text-to-SQL, and the portal around it, in production
          on AWS.
        </p>
      }
      facts={[
        { label: 'Employer', value: 'Entrek Engineering Ltd., oil and gas EPCM, Calgary', wide: true },
        { label: 'Role', value: 'Software, Systems and AI Developer; sole engineer, end to end', wide: true },
        { label: 'Period', value: 'Apr 2026 – present' },
        { label: 'Status', value: <Status tone="ok">In service</Status> },
        { label: 'Scope', value: '17 modules, 6 AI extraction engines', wide: true },
        { label: 'Deployment', value: 'AWS, separate staging and production', wide: true },
        { label: 'Source', value: 'Confidential; no screenshots, code or company data', wide: true },
      ]}
      toc={TOC}
      stack={[
        'React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Zod',
        'Python 3.12', 'FastAPI', 'SQLAlchemy 2.0', 'Alembic', 'Pydantic',
        'OpenAI GPT-4 Vision', 'Perplexity Sonar', 'LangChain', 'LangGraph', 'Text-to-SQL', 'Hybrid search',
        'Tesseract OCR', 'ezdxf', 'pdfplumber', 'python-docx',
        'PostgreSQL', 'AWS EC2', 'AWS RDS', 'AWS S3', 'Docker', 'Nginx', 'Microsoft SSO',
      ]}
    >
      <CaseSection id="problem" title="The problem">
        <p>
          EPCM work produces a large volume of difficult documents: scanned forms, vendor proposals
          that run to dozens of pages, CAD drawings, and design basis memos that are rewritten for
          every project. Across the industry, the information inside them is often re-keyed by hand
          into separate files and tools, with no single system holding projects, procurement, costs
          and documents together.
        </p>
        <p>
          The goal was one platform where each document enters once, its data is extracted and
          checked, and every team works from the same record.
        </p>
      </CaseSection>

      <CaseSection id="role" title="My role">
        <p>
          I&apos;m the engineer responsible for the system end to end: requirements with engineering
          and project teams, architecture, frontend, backend, database, AI integration,
          infrastructure and deployment, starting from an empty repository in April 2026.
        </p>
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <p>
          Documents enter once, are extracted and validated, and land in a relational database and
          object storage. Every AI feature reads from that store, and everything is delivered through
          one React portal behind single sign-on.
        </p>
        <Diagram
          caption="System architecture. Amber marks parts of the industry intelligence module that are still in rollout."
          stages={[
            {
              title: 'Inputs',
              nodes: [
                { label: 'Scanned PDFs and forms' },
                { label: 'CAD and DXF P&IDs' },
                { label: 'Excel, PPTX, vendor proposals' },
                { label: 'Public web and video sources', status: 'warn' },
              ],
            },
            {
              title: 'Processing',
              nodes: [
                { label: 'Six extraction engines', detail: 'GPT-4 Vision, concurrent batches' },
                { label: 'DXF parsing', detail: 'Geometry and topology' },
                { label: 'Chunking and embeddings' },
                { label: 'Research jobs', detail: 'PostgreSQL job queue', status: 'warn' },
              ],
            },
            {
              title: 'Storage',
              nodes: [
                { label: 'PostgreSQL', detail: 'Records, history, embeddings' },
                { label: 'Object storage', detail: 'Original documents' },
                { label: 'Semantic and graph index' },
              ],
            },
            {
              title: 'AI services',
              nodes: [
                { label: 'Cited answers', detail: 'RAG with reranking' },
                { label: 'Text-to-SQL agent' },
                { label: 'P&ID copilot' },
                { label: 'DBM drafting' },
                { label: 'Briefings and trends', status: 'warn' },
              ],
            },
            {
              title: 'Delivered',
              nodes: [
                { label: 'React portal', detail: '17 modules' },
                { label: 'Report Studio', detail: 'DOCX and PDF' },
                { label: 'Dashboards', detail: 'Financial burn charts' },
              ],
            },
          ]}
          base="Single sign-on with feature and document roles, running in Docker on AWS, with separate staging and production"
        />
        <Points
          items={[
            { title: 'Frontend', body: 'React 19, TypeScript, Vite and Tailwind; Zustand, TanStack Query, Zod and React Hook Form; Recharts; Feature-Sliced Design; Report Studio as an interactive report editor.' },
            { title: 'Backend', body: 'Python 3.12, FastAPI, SQLAlchemy 2.0, Alembic and Pydantic; PostgreSQL; APScheduler for notifications; a PostgreSQL job queue and worker for the intelligence module.' },
            { title: 'AI and documents', body: 'GPT-4 Vision through AsyncOpenAI; LangChain and LangGraph agents; graph retrieval with LLM reranking; a Text-to-SQL engine; Perplexity Sonar for web research; Tesseract OCR, LibreOffice, ezdxf, pdfplumber, python-docx and pdf2image.' },
            { title: 'Infrastructure', body: 'AWS compute, managed PostgreSQL and object storage; Docker Compose and Nginx; feature flags passed as build arguments.' },
          ]}
        />
      </CaseSection>

      <CaseSection id="modules" title="Modules">
        <p>Seventeen modules share one data model, one sign-in and one audit trail.</p>
        <DataTable
          caption="Platform modules and the AI used in each"
          columns={[
            { key: 'module', label: 'Module' },
            { key: 'does', label: 'What it does' },
            { key: 'ai', label: 'AI' },
          ]}
          rows={MODULES}
        />
      </CaseSection>

      <CaseSection id="extraction" title="Document extraction">
        <p>
          The most demanding part of the system. Six engines handle different document types —
          purchase orders, invoices, field tickets, project forms, budgets and vendor proposals — with
          the same architecture, tuned for different schemas. Each follows the same pipeline:
        </p>
        <Points items={EXTRACTION_STEPS} />
      </CaseSection>

      <CaseSection id="knowledge" title="Knowledge base and Text-to-SQL">
        <p>
          A multi-modal pipeline ingests CAD, Excel, PPTX, PDF and image inputs into a semantic index,
          with graph-based retrieval and LLM reranking on top: format-aware chunking, embedding, graph
          retrieval, reranking, multi-hop reasoning, then an answer that cites its sources.
        </p>
        <p>
          A Text-to-SQL engine lets the same agent query the relational database in the same
          conversation, so a question that needs both the numbers and the documents is answered in
          one place.
        </p>
      </CaseSection>

      <CaseSection id="pid" title="P&ID copilot">
        <p>
          DXF drawings are parsed deterministically: geometry is extracted, equipment classified, and
          a topology graph built. Only then does an LLM agent reason over the result, for process
          safety reviews, equipment inventories and questions. Keeping the parsing deterministic
          means the agent reasons over facts rather than guesses.
        </p>
      </CaseSection>

      <CaseSection id="reports" title="Design basis reports">
        <p>
          A drafting engine for Design Basis Memoranda paired with Report Studio, an interactive
          editor. Engineers generate a draft from source material, revise sections with AI
          assistance, and export DOCX or PDF. Engineers review and approve every section before it
          leaves the editor.
        </p>
      </CaseSection>

      <CaseSection id="intelligence" title="Industry intelligence">
        <Callout>
          <Status tone="warn">
            In rollout: built and tested, not yet in daily use.
          </Status>
        </Callout>
        <p>
          The module monitors public industry news, project announcements and industry video content
          on a schedule, using LLM web research, and turns what it finds into scored findings grouped
          by real-world event.
        </p>
        <p>
          On top of the findings: executive briefings, an opportunity pipeline with owners and next
          actions, weekly trend detection against an eight-week baseline, a directory that links
          mentions of projects and organizations, and an assistant that answers questions with hybrid
          full-text and vector retrieval and cites every claim. Monthly AI budgets per feature, a
          usage ledger and rate limits keep cost predictable.
        </p>
      </CaseSection>

      <CaseSection id="security" title="Security and environments">
        <p>
          Sign-in runs through single sign-on with the accounts staff already use, with feature-level
          and document-level role-based access control on top, so each person sees only the modules
          and files their role allows.
        </p>
        <p>
          Staging and production are fully separate environments. Feature flags injected at Docker
          build time let one codebase serve both with different feature sets.
        </p>
      </CaseSection>

      <CaseSection id="decisions" title="Key decisions">
        <Points items={DECISIONS} />
      </CaseSection>

      <CaseSection id="outcomes" title="Impact">
        <DataTable
          caption="Typical manual workflows compared with the platform"
          columns={[
            { key: 'area', label: 'Area' },
            { key: 'before', label: 'Manual approach' },
            { key: 'after', label: 'With the platform' },
            { key: 'time', label: 'Time', emphasis: true },
          ]}
          rows={OUTCOMES}
          note={
            <>
              <span className="text-warn">est.</span> Estimated from typical task durations for each
              workflow; not a controlled measurement.
            </>
          }
        />
      </CaseSection>

      <CaseSection id="lessons" title="Lessons">
        <Points items={LESSONS} />
      </CaseSection>
    </CaseLayout>
  );
}