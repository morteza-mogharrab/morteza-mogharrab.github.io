import type { Metadata } from 'next';
import {
  CaseLayout,
  CaseSection,
  Callout,
  CodeBlock,
  DataTable,
  Diagram,
  Points,
  Steps,
} from '@/components/ui/CaseStudy';
import { Status } from '@/components/ui/TitleBlock';
import { Estimate } from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/lib/projects';

const PROJECT = PROJECTS.find((p) => p.id === 'aer')!;
const REPO = PROJECT.repo!;

const DESCRIPTION =
  'Case study: an open-source LangChain agent that runs an Alberta Energy Regulator calibration audit end to end — seven tools, RAG over AER directives, report, follow-up and maintenance log.';

export const metadata: Metadata = {
  title: 'AER compliance agent',
  description: DESCRIPTION,
  alternates: { canonical: '/projects/aer-agent' },
  openGraph: {
    title: 'AER compliance agent — Morteza Mogharrab',
    description: DESCRIPTION,
    url: '/projects/aer-agent',
    type: 'article',
    images: ['/og-image.png'],
  },
};

const TOC = [
  { id: 'problem', title: 'The problem' },
  { id: 'approach', title: 'Retrieval versus an agent' },
  { id: 'architecture', title: 'Architecture' },
  { id: 'workflow', title: 'One audit, step by step' },
  { id: 'results', title: 'Results' },
  { id: 'lessons', title: 'Lessons' },
  { id: 'run', title: 'Run it yourself' },
];

const COMPARISON = [
  { aspect: 'Role', rag: 'Answers questions', agent: 'Carries out the task' },
  { aspect: 'Instruction', rag: '“Tell me about X”', agent: '“Audit X and handle it”' },
  { aspect: 'Tools', rag: 'One: vector search', agent: 'Seven: search, records, email, calendar, logs' },
  { aspect: 'Who decides the next step', rag: 'The user', agent: 'The model, within limits' },
  { aspect: 'Actions taken', rag: 'None', agent: 'Emails the report, schedules, logs' },
];

const RESULTS = [
  { metric: 'Complete audit', manual: <>2+ hours<Estimate /></>, agent: 'Under 30 seconds' },
  { metric: 'Manual steps', manual: <>10–15<Estimate /></>, agent: 'None after the instruction' },
  { metric: 'Report', manual: 'Compiled by hand', agent: 'Generated and emailed' },
  { metric: 'Follow-up', manual: 'Calendar entry by hand', agent: 'Scheduled, with a confirmation id' },
  { metric: 'Consistency', manual: 'Varies by analyst', agent: 'Same tool sequence at temperature 0' },
];

export default function AERAgentPage() {
  return (
    <CaseLayout
      project={PROJECT}
      lead={
        <p>
          Retrieval systems answer questions about regulations. This agent does the audit: from one
          plain-English instruction it searches Alberta Energy Regulator directives, checks equipment
          records, emails the report, schedules the follow-up and logs maintenance.
        </p>
      }
      facts={[
        { label: 'Type', value: 'Open-source project', wide: true },
        { label: 'Role', value: 'Sole developer' },
        { label: 'Period', value: '2025 – 2026' },
        { label: 'Model', value: 'GPT-4o, temperature 0', wide: true },
        {
          label: 'Source',
          value: (
            <a href={REPO} className="link" target="_blank" rel="noopener noreferrer">
              GitHub repository
            </a>
          ),
          wide: true,
        },
        { label: 'Status', value: <Status tone="off">Open source, runnable demo</Status>, wide: true },
        { label: 'Data', value: 'Real AER directives; sample facility records', wide: true },
      ]}
      toc={TOC}
      stack={['Python', 'LangChain 0.3', 'GPT-4o', 'ChromaDB', 'OpenAI embeddings', 'Pydantic 2', 'Gradio', 'pdfplumber']}
    >
      <CaseSection id="problem" title="The problem">
        <p>
          A compliance officer doesn&apos;t only need answers about AER directives. They need the
          audit done, the report sent, the follow-up scheduled and the maintenance logged — ten to
          fifteen manual steps across a document library, an equipment database, email and a
          calendar.
        </p>
      </CaseSection>

      <CaseSection id="approach" title="Retrieval versus an agent">
        <p>
          The shift from answering to acting is what makes this useful in compliance work. The agent
          uses retrieval as one of its tools rather than as the whole system.
        </p>
        <DataTable
          caption="Traditional retrieval compared with an autonomous agent"
          columns={[
            { key: 'aspect', label: 'Aspect' },
            { key: 'rag', label: 'Retrieval (RAG)' },
            { key: 'agent', label: 'Agent', emphasis: true },
          ]}
          rows={COMPARISON}
        />
      </CaseSection>

      <CaseSection id="architecture" title="Architecture">
        <p>
          The agent receives a goal, reasons about it with GPT-4o function calling, picks a tool,
          reads the result and repeats until the goal is met. There is no hard-coded decision tree;
          an iteration cap bounds cost.
        </p>
        <Diagram
          caption="Agent loop: the model chooses among seven tools until the audit is complete."
          stages={[
            { title: 'Instruction', nodes: [{ label: 'Plain-English goal', detail: 'Facility and directive' }] },
            {
              title: 'Agent',
              nodes: [
                { label: 'GPT-4o tool calling', detail: 'Temperature 0' },
                { label: 'AgentExecutor', detail: 'Max 15 iterations' },
              ],
            },
            {
              title: 'Tools',
              nodes: [
                { label: 'search_aer_directives', detail: 'ChromaDB, 2,653 chunks' },
                { label: 'list_facilities' },
                { label: 'get_facility_equipment' },
                { label: 'check_calibration_compliance' },
                { label: 'send_compliance_report' },
                { label: 'schedule_follow_up' },
                { label: 'log_maintenance_action' },
              ],
            },
            {
              title: 'Results',
              nodes: [{ label: 'Report emailed' }, { label: 'Follow-up scheduled' }, { label: 'Maintenance logged' }],
            },
          ]}
        />
        <CodeBlock
          label="Agent setup: deterministic, bounded and transparent"
          code={`class AERComplianceAgent:
    def __init__(self, api_key: str, model: str = "gpt-4o"):
        self.llm = ChatOpenAI(model=model, temperature=0, api_key=api_key)
        self.agent = create_tool_calling_agent(self.llm, audit_tools, self.prompt)
        self.agent_executor = AgentExecutor(
            agent=self.agent,
            tools=audit_tools,          # 7 tools
            verbose=True,               # every tool call visible
            max_iterations=15,          # cost cap
            handle_parsing_errors=True,
        )`}
        />
      </CaseSection>

      <CaseSection id="workflow" title="One audit, step by step">
        <Callout>
          “Audit facility FAC-AB-001 for Directive 017 compliance and email results to
          safety@example.com”
        </Callout>
        <Steps
          items={[
            { title: 'Knowledge retrieval', body: 'search_aer_directives finds the 365-day calibration requirement in ChromaDB.' },
            { title: 'Data collection', body: 'get_facility_equipment returns four items with their calibration dates.' },
            { title: 'Compliance check', body: 'check_calibration_compliance flags two items overdue, at 400 and 380 days.' },
            { title: 'Report', body: 'send_compliance_report emails the findings with the specific equipment ids.' },
            { title: 'Follow-up', body: 'schedule_follow_up creates a calendar entry and returns a confirmation id.' },
            { title: 'Documentation', body: 'log_maintenance_action runs twice, once per violation.' },
          ]}
        />
      </CaseSection>

      <CaseSection id="results" title="Results">
        <p>Measured on the sample facility in the repository; the manual baseline is an estimate.</p>
        <DataTable
          caption="Manual audit compared with the agent"
          columns={[
            { key: 'metric', label: 'Measure' },
            { key: 'manual', label: 'Manual' },
            { key: 'agent', label: 'With the agent', emphasis: true },
          ]}
          rows={RESULTS}
          note={
            <>
              <span className="text-warn">est.</span> Estimated time and steps for an analyst doing the
              same audit by hand.
            </>
          }
        />
      </CaseSection>

      <CaseSection id="lessons" title="Lessons">
        <Points
          items={[
            { title: 'Function calling is what makes an agent', body: 'The model chooses the order of tool calls. That is a different kind of system from hard-coded logic or plain retrieval, and the difference shows immediately in practice.' },
            { title: 'Tool descriptions are the interface', body: 'The model reads each docstring to choose a tool. Ambiguous descriptions caused wrong tool selection more reliably than any other failure.' },
            { title: 'Temperature 0 for compliance work', body: 'Regulatory work needs consistent tool selection and no creative answers.' },
            { title: 'Validate what the model sends to tools', body: 'Pydantic schemas catch bad arguments before a tool runs. Silent failures are not acceptable in a compliance workflow.' },
          ]}
        />
      </CaseSection>

      <CaseSection id="run" title="Run it yourself">
        <CodeBlock
          label="Requires Python 3.9+ and an OpenAI API key; the web interface runs on localhost:7860"
          code={`git clone ${REPO}.git
cd aer-compliance-agent
python3 -m venv venv && source venv/bin/activate
pip install -r requirements_agent.txt
export OPENAI_API_KEY='your-key-here'
python3 agent_app.py`}
        />
      </CaseSection>
    </CaseLayout>
  );
}
