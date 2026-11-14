import type { Metadata } from 'next';
import {
  CaseLayout,
  CaseSection,
  CodeBlock,
  DataTable,
  Diagram,
  Points,
  Steps,
} from '@/components/ui/CaseStudy';
import { Status } from '@/components/ui/TitleBlock';
import { Estimate } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/projects';

const PROJECT = PROJECTS.find((p) => p.id === 'llm')!;
const REPO = PROJECT.repo!;

const DESCRIPTION =
  'Case study: an open-source document extraction pipeline running 450+ records a minute across OpenAI, Anthropic or local Ollama models, with a thread-safe rate limiter and four layers of output validation.';

export const metadata: Metadata = {
  title: 'Multi-model document extraction pipeline',
  description: DESCRIPTION,
  alternates: { canonical: '/projects/llm-pipeline' },
  openGraph: {
    title: 'Multi-model document extraction pipeline — Morteza Mogharrab',
    description: DESCRIPTION,
    url: '/projects/llm-pipeline',
    type: 'article',
    images: ['/og-image.png'],
  },
};

const TOC = [
  { id: 'problem', title: 'The problem' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'backends', title: 'Three backends, one interface' },
  { id: 'rate-limiting', title: 'Rate limiting' },
  { id: 'validation', title: 'Output validation' },
  { id: 'results', title: 'Results' },
  { id: 'lessons', title: 'Lessons' },
  { id: 'run', title: 'Run it yourself' },
];

const BACKENDS = [
  { backend: 'OpenAI GPT-4o-mini', throughput: '450 requests/min', cost: '$0.50', accuracy: '99.2%', use: 'High-volume batches' },
  { backend: 'Anthropic Claude Sonnet', throughput: '45 requests/min', cost: '$3.00', accuracy: '99.5%', use: 'Research-heavy records' },
  { backend: 'Ollama, Qwen 2.5 32B', throughput: 'Hardware-bound', cost: '$0', accuracy: '98.1%', use: 'Privacy-sensitive data' },
];

const RESULTS = [
  { metric: 'Time for 1,000 records', manual: <>~100 hours<Estimate /></>, system: '~3 minutes' },
  { metric: 'Cost for 1,000 records', manual: <>~$2,000 in labour<Estimate /></>, system: '$0.50 (OpenAI) or $0 (Ollama)' },
  { metric: 'Accuracy', manual: <>~95%<Estimate /></>, system: '98%+ after validation' },
  { metric: 'Throughput', manual: <>~10 per hour<Estimate /></>, system: '450+ per minute' },
];

export default function LLMPipelinePage() {
  return (
    <CaseLayout
      project={PROJECT}
      lead={
        <p>
          LLM APIs make extraction look easy in a prototype. At volume, rate limits trip within
          seconds, costs climb, and malformed responses quietly corrupt the output. This pipeline
          handles each of those, and switches between three model providers by configuration.
        </p>
      }
      facts={[
        { label: 'Type', value: 'Open-source project', wide: true },
        { label: 'Role', value: 'Sole developer' },
        { label: 'Period', value: '2025 – 2026' },
        { label: 'Backends', value: 'OpenAI, Anthropic, Ollama', wide: true },
        {
          label: 'Source',
          value: (
            <a href={REPO} className="link" target="_blank" rel="noopener noreferrer">
              GitHub repository
            </a>
          ),
          wide: true,
        },
        { label: 'Status', value: <Status tone="off">Open source</Status> },
        { label: 'Throughput', value: '450+ records/min' },
        { label: 'Validation', value: 'Four layers, before output', wide: true },
      ]}
      toc={TOC}
      stack={['Python 3.9+', 'OpenAI SDK', 'Anthropic SDK', 'Ollama', 'ThreadPoolExecutor', 'pandas', 'tiktoken', 'Pydantic']}
    >
      <CaseSection id="problem" title="The problem">
        <Points
          items={[
            { title: 'Rate limits', body: 'Cloud APIs throttle at 50–500 requests a minute. Naive concurrency hits the limit within seconds and fails silently.' },
            { title: 'Cost', body: 'Ten thousand documents cost $5–$50 depending on the provider. Without routing, bills are unpredictable.' },
            { title: 'Failures', body: 'Timeouts, 429 responses and malformed output are certain at volume. Unhandled, they corrupt the dataset without anyone noticing.' },
            { title: 'Vendor lock-in', body: 'With one provider, a deprecation or price change means re-engineering rather than a configuration change.' },
          ]}
        />
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <Diagram
          caption="Records flow through a worker pool, a shared rate limiter, the selected backend and four validation layers."
          stages={[
            { title: 'Input', nodes: [{ label: 'Structured records', detail: 'CSV batches' }] },
            { title: 'Workers', nodes: [{ label: 'ThreadPoolExecutor', detail: 'About 2× CPU cores' }] },
            { title: 'Limiter', nodes: [{ label: 'Token bucket', detail: 'Requests and tokens per minute' }] },
            {
              title: 'Backend',
              nodes: [{ label: 'OpenAI' }, { label: 'Anthropic' }, { label: 'Ollama (local)' }],
            },
            { title: 'Validation', nodes: [{ label: 'Format, type, range, fuzzy match' }] },
            { title: 'Output', nodes: [{ label: 'Validated rows' }] },
          ]}
        />
      </CaseSection>

      <CaseSection id="backends" title="Three backends, one interface">
        <p>
          A strategy pattern hides the provider. Caller code is identical for all three, so moving a
          workload to a cheaper or private model is a configuration change.
        </p>
        <CodeBlock
          label="Backend-agnostic interface"
          code={`class DocumentAnalyzer:
    """Backend-agnostic document processing interface."""
    def analyze_document(self, row_data: dict) -> dict:
        raise NotImplementedError

# Caller code is identical for every backend
analyzer = get_analyzer(backend=config.BACKEND)  # "openai" | "anthropic" | "ollama"
result = analyzer.analyze_document(row)`}
        />
        <DataTable
          caption="Backend comparison"
          columns={[
            { key: 'backend', label: 'Backend' },
            { key: 'throughput', label: 'Throughput' },
            { key: 'cost', label: 'Cost per 1,000' },
            { key: 'accuracy', label: 'First-pass accuracy', emphasis: true },
            { key: 'use', label: 'Best for' },
          ]}
          rows={BACKENDS}
          note="At 10,000 records a day, moving from OpenAI to Ollama saves about $1,825 a year with no code changes."
        />
      </CaseSection>

      <CaseSection id="rate-limiting" title="Rate limiting">
        <p>
          A token bucket guarded by a lock, with a sliding window of timestamps for an accurate
          per-minute rate. It enforces both the request count and estimated token use, because the
          token limit is often the one that binds.
        </p>
        <CodeBlock
          label="Thread-safe limiter that enforces whichever limit is hit first"
          code={`class ThreadSafeRateLimiter:
    def __init__(self, max_per_minute: int, tokens_per_request: int,
                 max_tokens_per_minute: int):
        self.lock = Lock()
        self.timestamps = deque()
        self.safe_rate = min(
            max_per_minute,
            int((max_tokens_per_minute / tokens_per_request) * 0.85),
        )

    def acquire(self):
        with self.lock:
            now = time.monotonic()
            while self.timestamps and now - self.timestamps[0] >= 60:
                self.timestamps.popleft()
            if len(self.timestamps) >= self.safe_rate:
                time.sleep(60 - (now - self.timestamps[0]))
            self.timestamps.append(time.monotonic())`}
        />
        <p>
          Across 5,000+ requests it produced no rate-limit errors while holding 85% of the theoretical
          maximum throughput.
        </p>
      </CaseSection>

      <CaseSection id="validation" title="Output validation">
        <p>Models sometimes ignore the required format. Every response passes four checks, in order:</p>
        <Steps
          items={[
            { title: 'Format', body: 'Exactly nine pipe-separated fields; a miscount retries immediately with a reinforced prompt.' },
            { title: 'Type', body: 'Integers must be integers and enums must match the schema; coerce where safe ("85" → 85), reject where not.' },
            { title: 'Range', body: 'Scores are clamped to 0–100 with a warning rather than rejected.' },
            { title: 'Fuzzy match', body: '"ontario", "ON" and "Ontario" resolve to the same value, so case and abbreviations don’t cause failures.' },
          ]}
        />
      </CaseSection>

      <CaseSection id="results" title="Results">
        <DataTable
          caption="Manual processing compared with the pipeline"
          columns={[
            { key: 'metric', label: 'Measure' },
            { key: 'manual', label: 'Manual' },
            { key: 'system', label: 'Pipeline', emphasis: true },
          ]}
          rows={RESULTS}
          note={
            <>
              <span className="text-warn">est.</span> Estimated for a person doing the same extraction
              by hand.
            </>
          }
        />
      </CaseSection>

      <CaseSection id="lessons" title="Lessons">
        <Points
          items={[
            { title: 'More workers is not always faster', body: 'Twenty workers ran slower than ten for these I/O-bound calls because of thread-switching overhead. About twice the CPU core count was best — measure rather than assume.' },
            { title: 'Token budgets bind before request counts', body: 'Rate-limit errors on a well-tuned request rate usually traced back to the tokens-per-minute cap, so both are enforced.' },
            { title: 'Parse defensively', body: 'Without strict schemas and fuzzy matching, about 2% of responses failed to parse first time. Design for the model to deviate.' },
            { title: 'One example in the prompt helps', body: 'Adding a single well-formed output example cut first-pass parse failures by over 20% on all three backends.' },
          ]}
        />
      </CaseSection>

      <CaseSection id="run" title="Run it yourself">
        <CodeBlock
          label="Requires Python 3.9+; add an API key to .env, or use Ollama locally for free"
          code={`git clone ${REPO}.git
cd llm-document-intelligence && pip install -r requirements.txt
cp env.example .env

python src/document_analyzer_openai.py     # GPT-4o-mini
python src/document_analyzer_anthropic.py  # Claude Sonnet
python src/document_analyzer_ollama.py     # local, free`}
        />
      </CaseSection>
    </CaseLayout>
  );
}
