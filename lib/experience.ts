export interface Highlight {
  /** Short bold label, e.g. "P&ID Intelligence Copilot". */
  label: string;
  text: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  type: string;
  location: string;
  period: string;
  isCurrent: boolean;
  /** One-sentence framing shown above the highlights. */
  summary: string;
  highlights: Highlight[];
  tags: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  specialization: string;
  period: string;
  gpa: string;
  award: string | null;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  issued: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'entrek',
    company: 'Entrek Engineering Ltd.',
    title: 'Software Systems & AI Developer',
    type: 'Permanent Full-time',
    location: 'Calgary, Alberta',
    period: 'Apr 2026 – Present',
    isCurrent: true,
    summary:
      "Building the firm's AI-integrated engineering and operations platform from scratch, replacing file- and spreadsheet-based Microsoft 365 workflows with one cloud-deployed portal.",
    highlights: [
      {
        label: 'Enterprise AI Knowledge Base & Text-to-SQL',
        text: 'Multi-modal ingestion (CAD, Excel, PPTX, PDF, Vision) with graph-based retrieval, LLM reranking and cited chat, plus a Text-to-SQL engine for multi-hop reasoning across relational and unstructured data. Estimated to cut document look-up from ~20 minutes to under a minute per question.',
      },
      {
        label: 'Industry Intelligence Platform',
        text: 'Monitors clients, competitors and projects via LLM web research and video summaries; delivers de-duplicated findings, executive briefings, an opportunity pipeline, trend detection, an entity directory and a RAG assistant with hybrid full-text/vector search. In rollout; designed to replace an estimated ~6 hours a week of manual market monitoring.',
      },
      {
        label: 'P&ID Intelligence Copilot',
        text: 'Deterministic DXF parsing and topology mapping combined with LLM agents to automate equipment extraction and process safety audits, reducing equipment-list extraction from an estimated ~3 hours to under 10 minutes per drawing.',
      },
      {
        label: 'Automated Engineering Reports (DBM)',
        text: 'AI rewriting engine for Design Basis Memoranda plus an interactive Report Studio to generate, revise and export (DOCX/PDF) technical reports; first drafts in an estimated ~2 hours instead of ~2 days.',
      },
      {
        label: 'Procurement & Bid Automation',
        text: 'Parses unstructured vendor proposals, extracts technical and commercial data, and automates bid-spread leveling, comparison and validation, cutting bid leveling from an estimated ~2 days of Excel work to under an hour per package.',
      },
      {
        label: 'Operations Platform',
        text: 'Tracks budgets, cost codes, field tickets, purchase orders, invoices and meeting minutes with real-time burn charts, replacing an estimated day of spreadsheet consolidation with live dashboards.',
      },
      {
        label: 'Security & Cloud',
        text: 'Microsoft SSO (Azure AD) with feature- and document-level RBAC; AWS deployment on Docker, EC2, RDS and S3 with separated staging and production environments.',
      },
    ],
    tags: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'RAG',
      'LLM Agents',
      'Text-to-SQL',
      'AWS',
      'Docker',
    ],
  },
  {
    id: 'independent',
    company: 'Independent Practice',
    title: 'Independent Software & AI Developer',
    type: 'Self-employed',
    location: 'Edmonton, Alberta',
    period: 'Sep 2025 – Apr 2026',
    isCurrent: false,
    summary: "Applied R&D period building domain-specific AI systems for Alberta's industrial sector.",
    highlights: [
      {
        label: 'AER Compliance Agent',
        text: 'LangChain agentic system orchestrating 7 tools (ChromaDB RAG, equipment DB, email, calendar, maintenance logging) to run autonomous compliance audits. Cut an audit of the sample facility from an estimated 2 hours to under 30 seconds.',
      },
      {
        label: 'LLM Document Intelligence Pipeline',
        text: 'Hybrid inference engine processing 1,000+ structured records concurrently across OpenAI, Anthropic and local Ollama at 450+ records/minute with thread-safe rate limiting.',
      },
      {
        label: 'Marketing Automation',
        text: 'n8n pipeline integrating Gemini and GPT-4 Vision, producing 200+ assets/day at a 97.5% cost reduction versus manual production.',
      },
    ],
    tags: ['Agentic AI', 'LangChain', 'RAG', 'Python', 'ChromaDB', 'n8n'],
  },
  {
    id: 'piko',
    company: 'Piko Digital Ltd.',
    title: 'Full Stack Software Engineer (Core Platform)',
    type: 'Contract Full-time',
    location: 'Edmonton, Alberta',
    period: 'May 2024 – Aug 2025',
    isCurrent: false,
    summary:
      'Worked across the full stack of a core social platform: microservices, frontend, mobile, data layer and operations.',
    highlights: [
      {
        label: 'Scale',
        text: 'Helped scale the platform to 1,000+ daily active users through microservice architecture and full-stack engineering.',
      },
      {
        label: 'Analytics Dashboard',
        text: 'Built a real-time analytics dashboard aggregating 15+ data sources, a 300% improvement in analytics.',
      },
      {
        label: 'Auth & Governance',
        text: 'Automated JWT auth and RBAC, cutting admin processing time by 60%.',
      },
      {
        label: 'Component Library',
        text: '50+ React Native/TypeScript components for iOS, Android and web; 40% faster development.',
      },
      {
        label: 'Mentorship',
        text: 'Mentored 3 interns and wrote 20+ SOPs; 40% faster onboarding.',
      },
    ],
    tags: ['Spring Boot', 'React', 'React Native', 'TypeScript', 'PostgreSQL', 'GraphQL', 'Docker'],
  },
];

// Only University of Alberta — the credential that matters for this market
export const EDUCATION: EducationEntry[] = [
  {
    school: 'University of Alberta',
    degree: 'Master of Computing Science',
    specialization: 'Multimedia',
    period: 'Sep 2023 – Apr 2025',
    gpa: '4.0 / 4.0',
    award: "Graduate Course-based Master's Community Engagement Award, Mar 2025",
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    name: 'Mitacs Innovation Leader',
    issuer: 'Mitacs',
    issued: 'Nov 2026',
  },
];
