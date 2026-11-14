import type { Metadata } from 'next';
import {
  CaseLayout,
  CaseSection,
  Callout,
  CodeBlock,
  DataTable,
  Diagram,
  Points,
  SubHeading,
} from '@/components/ui/CaseStudy';
import { Status } from '@/components/ui/TitleBlock';
import { Estimate } from '@/components/ui/ProjectCard';
import { FEATURED } from '@/lib/projects';

const DESCRIPTION =
  'Case study: the AI-integrated operations and knowledge platform for a Calgary oil and gas engineering firm — document extraction, RAG and Text-to-SQL, a P&ID copilot, automated reports, bid automation and industry intelligence, deployed on AWS.';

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
  { id: 'outcomes', title: 'Before and after' },
  { id: 'lessons', title: 'Lessons' },
];

const MODULES = [
  { module: 'Knowledge base', does: 'Multi-modal document ingestion, cited chat, Text-to-SQL', ai: 'Graph retrieval, reranking, Text-to-SQL' },
  { module: 'Report Studio', does: 'Design basis memo rewriting, revision, DOCX and PDF export', ai: 'DBM rewriting engine' },
  { module: 'Projects', does: 'Project lifecycle, status, deliverables', ai: 'Project information form extraction' },
  { module: 'Procurement', does: 'Purchase orders, shipping, vendor quotes', ai: 'PO extraction' },
  { module: 'Bid spread', does: 'Vendor proposals, comparison tables, leveling', ai: 'Proposal extraction and leveling' },
  { module: 'Invoices', does: 'Invoice management and approval workflows', ai: 'Invoice extraction' },
  { module: 'Field tickets', does: 'Field operations documentation', ai: 'Field ticket extraction' },
  { module: 'Cost codes', does: 'Project cost structure, client mappings', ai: 'AI categorisation' },
  { module: 'Budget', does: 'Budget tracking, burn charts, reporting', ai: 'Budget extraction' },
  { module: 'P&ID copilot', does: 'Drawing analysis, topology, safety audits', ai: 'LLM agent over parsed drawings' },
  {
    module: 'Industry intelligence',
    does: 'Client and competitor watch list, briefings, opportunity pipeline, trends, directory',
    ai: <Status tone="warn">LLM web research and RAG assistant; in rollout</Status>,
  },
  { module: 'Clients', does: 'Client relationship management', ai: '—' },
  { module: 'Vendors', does: 'Vendor registry and document vault', ai: '—' },
  { module: 'Documents', does: 'Folder hierarchy with document-level access', ai: '—' },
  { module: 'Dashboard', does: 'KPIs, financial charts, activity feed', ai: '—' },
  { module: 'Meeting minutes', does: 'Rich-text editor, PDF and DOCX export', ai: '—' },
  { module: 'Users', does: 'Administration, Microsoft SSO, role-based access', ai: '—' },
];

const OUTCOMES = [
  { area: 'Knowledge retrieval', before: 'Searching SharePoint and OneDrive folders', after: 'Cited answers in chat', time: <>~20 min → under 1 min per question<Estimate /></> },
  { area: 'Bid evaluation', before: 'Several Excel spreadsheets per package', after: 'One comparison with leveling assist', time: <>~2 days → under 1 hr per package<Estimate /></> },
  { area: 'Technical reports', before: 'Rewriting design basis memos by hand in Word', after: 'AI rewrite, revise in Report Studio, export', time: <>~2 days → ~2 hrs per first draft<Estimate /></> },
  { area: 'Engineering drawings', before: 'Static PDF and DXF files', after: 'Queryable through an LLM agent', time: <>~3 hrs → under 10 min per equipment list<Estimate /></> },
  { area: 'Cost reporting', before: 'Consolidating spreadsheets by hand', after: 'Live dashboards with burn charts', time: <>~1 day → live<Estimate /></> },
  { area: 'Invoice processing', before: 'Manual data entry', after: 'AI extraction in under 30 seconds', time: <>~10 min → under 30 s per invoice<Estimate /></> },
  { area: 'Market intelligence', before: 'Ad hoc web searches and newsletters', after: 'Weekly briefings, pipeline and trend alerts', time: <>~6 hrs a week, once rolled out<Estimate /></> },
  { area: 'Procurement tracking', before: 'Excel and Outlook threads', after: 'One purchase-order system with extraction', time: 'One source of truth' },
  { area: 'Field documentation', before: 'Paper forms', after: 'Digital tickets with extraction', time: 'No re-keying' },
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
    title: 'Microsoft SSO with two levels of access control',
    body: 'The firm already lives in Microsoft 365, so Azure AD sign-in avoids a second set of credentials. Feature-level roles decide which modules a person can use; document-level roles decide which files they can see, because engineering and commercial documents have different audiences.',
  },
];

const LESSONS = [
  {
    title: 'asyncio.gather() is the right tool for batch AI work',
    body: 'A 70-page document takes about 75 seconds page by page and about 25 seconds in concurrent batches. The hard part is error handling per batch, so one bad page does not fail the whole document.',
  },
  {
    title: 'Merge rules come from real documents',
    body: 'A proposal might name the vendor on page 1 and the total on page 47. The merge strategy — first non-null for core fields, last non-null for equipment attributes — came from watching how information is spread across real files.',
  },
  {
    title: 'Keep AI engines apart from business logic',
    body: 'proposal_engine.py cannot affect bid_spread_router.py because they share no state. Holding that line takes discipline, and it pays off when debugging late at night.',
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
          An oil and gas EPCM firm in Calgary ran on Microsoft 365 files, spreadsheets and email. I&apos;m
          building the platform that replaces them: seventeen modules, six AI extraction engines, a
          knowledge base with cited answers and Text-to-SQL, and the operations portal around it,
          deployed on AWS.
        </p>
      }
      facts={[
        { label: 'Client', value: 'Entrek Engineering Ltd., oil and gas EPCM, Calgary', wide: true },
        { label: 'Role', value: 'Engineer responsible end to end', wide: true },
        { label: 'Period', value: 'Apr 2026 – present' },
        { label: 'Status', value: <Status tone="ok">In service</Status> },
        { label: 'Deployment', value: 'AWS, separate staging and production', wide: true },
        { label: 'Access', value: 'Microsoft SSO, feature and document roles', wide: true },
        { label: 'Source', value: 'Confidential; no screenshots or code', wide: true },
      ]}
      toc={TOC}
      stack={[
        'React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Zod',
        'Python 3.12', 'FastAPI', 'SQLAlchemy 2.0', 'Alembic', 'Pydantic',
        'OpenAI GPT-4 Vision', 'Perplexity Sonar', 'LangChain', 'LangGraph', 'Text-to-SQL', 'Hybrid search',
        'Tesseract OCR', 'ezdxf', 'pdfplumber', 'python-docx',
        'PostgreSQL', 'AWS EC2', 'AWS RDS', 'AWS S3', 'Route 53', 'Docker', 'Nginx', 'Azure AD SSO',
      ]}
    >
      <CaseSection id="problem" title="The problem">
        <p>
          Entrek Engineering is a Calgary oil and gas engineering and project management firm. Before
          this system, operations ran on Microsoft 365: Excel workbooks, Outlook threads, and files
          spread across SharePoint and OneDrive. Projects, vendors, clients, procurement, field
          tickets, invoices and bid evaluations had no shared system of record, and much of the work
          was re-keying data from one document into another.
        </p>
        <p>
          The documents themselves are hard: scanned forms, 70-page vendor proposals, CAD drawings,
          and design basis memos that are rewritten for every project.
        </p>
      </CaseSection>

      <CaseSection id="role" title="My role">
        <p>
          I&apos;m the engineer responsible for the system end to end: architecture, frontend,
          backend, database, AI integration, infrastructure and deployment, starting from an empty
          repository in April 2026.
        </p>
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <p>
          Documents enter once, are extracted and validated, and land in PostgreSQL and S3. Every AI
          feature reads from that store, and everything is delivered through one React portal behind
          Microsoft sign-in.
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
                { label: 'Web and video sources', status: 'warn' },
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
                { label: 'PostgreSQL on RDS', detail: 'Records, history, embeddings' },
                { label: 'S3', detail: 'Original documents' },
                { label: 'Semantic and graph index' },
              ],
            },
            {
              title: 'AI services',
              nodes: [
                { label: 'Cited answers', detail: 'RAG with reranking' },
                { label: 'Text-to-SQL agent' },
                { label: 'P&ID copilot' },
                { label: 'DBM rewriting' },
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
          base="Microsoft SSO (Azure AD) with feature and document roles, on AWS EC2, RDS and S3 in Docker, with separate staging and production"
        />
        <Points
          items={[
            { title: 'Frontend', body: 'React 19, TypeScript, Vite and Tailwind; Zustand, TanStack Query, Zod and React Hook Form; Recharts; Feature-Sliced Design; Report Studio as an interactive report editor.' },
            { title: 'Backend', body: 'Python 3.12, FastAPI, SQLAlchemy 2.0, Alembic and Pydantic; PostgreSQL on RDS; S3 for files; APScheduler for notifications; a PostgreSQL job queue and worker for the intelligence module.' },
            { title: 'AI and documents', body: 'GPT-4 Vision through AsyncOpenAI; LangChain and LangGraph agents; graph retrieval with LLM reranking; a Text-to-SQL engine; Perplexity Sonar for web research; Tesseract OCR, LibreOffice, ezdxf, pdfplumber, python-docx and pdf2image.' },
            { title: 'Infrastructure', body: 'EC2, RDS, S3, Route 53 and a VPC; Docker Compose and Nginx with TLS 1.2 and 1.3; feature flags passed as build arguments.' },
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
          the same architecture, tuned for different schemas.
        </p>
        <CodeBlock
          label="Concurrent batch extraction: a 70-page document in about 25 seconds instead of 75 (simplified)"
          code={`async def extract_document(file_path: str) -> dict:
    pages = await load_and_preprocess_pages(file_path)
    # Per page: orientation correction (Tesseract OSD),
    # contrast, sharpening and upscaling, then GPT-4 Vision.

    batches = [pages[i:i + 20] for i in range(0, len(pages), 20)]
    results = await asyncio.gather(*[process_batch(b) for b in batches])

    # First non-null wins for core fields,
    # last non-null for equipment attributes.
    return merge_results(results)`}
        />
        <p>
          Each call retries three times with exponential backoff on both JSON parse errors and API
          errors, and a forced JSON response format stops free-text replies.
        </p>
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
          safety audits, equipment inventories and questions. Keeping the parsing deterministic means
          the agent reasons over facts rather than guesses.
        </p>
      </CaseSection>

      <CaseSection id="reports" title="Design basis reports">
        <p>
          A rewriting engine for Design Basis Memoranda paired with Report Studio, an interactive
          editor. Engineers generate a draft from source material, revise sections with AI
          assistance, and export DOCX or PDF.
        </p>
      </CaseSection>

      <CaseSection id="intelligence" title="Industry intelligence">
        <Callout>
          <Status tone="warn">
            In rollout: built and tested, not yet in daily use.
          </Status>
        </Callout>
        <p>
          Business development used to mean someone searching the web between projects. This module
          watches a list of clients, competitors and projects on a schedule, using LLM web research
          and summaries of industry videos, and turns what it finds into scored findings grouped by
          real-world event.
        </p>
        <p>
          On top of the findings: executive briefings, an opportunity pipeline with owners and next
          actions, weekly trend detection against an eight-week baseline, a directory that links every
          mention of a project, company or person, and an assistant that answers questions with
          hybrid full-text and vector retrieval and cites every claim. Monthly AI budgets per feature,
          a usage ledger and rate limits keep cost predictable.
        </p>
      </CaseSection>

      <CaseSection id="security" title="Security and environments">
        <p>
          Sign-in runs through Microsoft SSO (Azure AD), with feature-level and document-level
          role-based access control on top.
        </p>
        <p>
          Staging and production are fully separate: their own EC2 instances, RDS databases and S3
          buckets. Feature flags injected at Docker build time let one codebase serve both with
          different feature sets. Nginx is configured for TLS 1.2 and 1.3, gzip, 600-second proxy
          timeouts for long AI operations and 200 MB uploads.
        </p>
      </CaseSection>

      <CaseSection id="decisions" title="Key decisions">
        <Points items={DECISIONS} />
      </CaseSection>

      <CaseSection id="outcomes" title="Before and after">
        <DataTable
          caption="Workflows before and after the platform"
          columns={[
            { key: 'area', label: 'Area' },
            { key: 'before', label: 'Before' },
            { key: 'after', label: 'After' },
            { key: 'time', label: 'Time', emphasis: true },
          ]}
          rows={OUTCOMES}
          note={
            <>
              <span className="text-warn">est.</span> Estimated from typical task durations before and
              after each workflow moved onto the platform; not a controlled measurement.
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
