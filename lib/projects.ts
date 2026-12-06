export interface Outcome {
  value: string;
  label: string;
  /** True when the figure is an estimate rather than a measurement. */
  estimate?: boolean;
}

export type ProjectStatus = 'in-service' | 'in-development' | 'completed' | 'open-source';

export interface Project {
  id: string;
  title: string;
  /** What kind of system it is, in plain words. */
  kind: string;
  context: string;
  period: string;
  role: string;
  status: ProjectStatus;
  summary: string;
  outcomes: Outcome[];
  tags: string[];
  href: string;
  repo: string | null;
  confidential: boolean;
}

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  'in-service': 'In service, ongoing',
  'in-development': 'In development',
  completed: 'Completed',
  'open-source': 'Open source',
};

export const FEATURED: Project = {
  id: 'entrek',
  title: 'Entrek Engineering operations and AI platform',
  kind: 'Enterprise platform',
  context: 'Entrek Engineering Ltd., Calgary',
  period: 'Apr 2026 – present',
  role: 'Engineer responsible end to end: architecture, frontend, backend, AI, infrastructure',
  status: 'in-service',
  summary:
    "As the sole engineer at a Calgary oil and gas EPCM firm, I'm building its operations and AI platform from an empty repository: AI extraction for scanned documents and vendor bids, a knowledge base with cited answers and Text-to-SQL, a P&ID copilot, AI-assisted design basis reports, industry intelligence, and the operations portal around them, deployed on AWS behind single sign-on.",
  outcomes: [
    { value: '2 days → <1 hr', label: 'Bid leveling per package', estimate: true },
    { value: '~2 days → ~2 hrs', label: 'First draft of a design basis memo', estimate: true },
    { value: '~3 hrs → <10 min', label: 'Equipment list from a P&ID', estimate: true },
    { value: '17', label: 'Modules on one platform' },
  ],
  tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'RAG', 'Text-to-SQL', 'LLM agents', 'AWS', 'Azure AD'],
  href: '/projects/entrek',
  repo: null,
  confidential: true,
};

export const PROJECTS: Project[] = [
  {
    id: 'aer',
    title: 'AER compliance agent',
    kind: 'Agentic AI',
    context: 'Independent project',
    period: '2025 – 2026',
    role: 'Sole developer',
    status: 'open-source',
    summary:
      'A LangChain agent that runs an Alberta Energy Regulator calibration audit from one plain-English instruction: it searches the directives, checks equipment records, emails the report, schedules the follow-up and logs maintenance, using seven tools.',
    outcomes: [
      { value: '2 hrs → <30 s', label: 'Audit on the sample facility', estimate: true },
      { value: '7', label: 'Tools the agent chooses between' },
    ],
    tags: ['Python', 'LangChain', 'GPT-4o', 'ChromaDB', 'Pydantic'],
    href: '/projects/aer-agent',
    repo: 'https://github.com/morteza-mogharrab/aer-compliance-agent',
    confidential: false,
  },
  {
    id: 'llm',
    title: 'Multi-model document extraction pipeline',
    kind: 'Document intelligence',
    context: 'Independent project',
    period: '2025 – 2026',
    role: 'Sole developer',
    status: 'open-source',
    summary:
      'A batch extraction pipeline that processes structured records concurrently through OpenAI, Anthropic or a local Ollama model, switched by configuration. A thread-safe rate limiter and four layers of output validation keep it within API limits and stop malformed results.',
    outcomes: [
      { value: '450+', label: 'Records per minute' },
      { value: '98.1–99.5%', label: 'First-pass parse accuracy, by backend' },
    ],
    tags: ['Python', 'OpenAI', 'Anthropic', 'Ollama', 'Pydantic'],
    href: '/projects/llm-pipeline',
    repo: 'https://github.com/morteza-mogharrab/llm-document-intelligence',
    confidential: false,
  },
  {
    id: 'piko',
    title: 'Piko Digital platform',
    kind: 'Web and mobile platform',
    context: 'Piko Digital Ltd., Edmonton',
    period: 'May 2024 – Aug 2025',
    role: 'Full-stack engineer on the core platform team, working with a tech lead and senior engineers',
    status: 'completed',
    summary:
      'Admin and analytics platform plus a cross-platform React Native app for a social platform. On the core team, I built analytics dashboards, JWT and role-based access, and moderation tooling, and contributed to a shared component library for iOS, Android and web.',
    outcomes: [
      { value: '1,000+', label: 'Daily active users on the platform' },
      { value: '~60%', label: 'Less admin processing time', estimate: true },
    ],
    tags: ['Spring Boot', 'React', 'React Native', 'PostgreSQL', 'GraphQL'],
    href: '/projects/piko',
    repo: null,
    confidential: true,
  },
];

/** Every case study, in the order used for "next project" links. */
export const CASE_STUDIES = [FEATURED, ...PROJECTS];