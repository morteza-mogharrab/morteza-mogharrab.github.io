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
      "Sole engineer building the firm's AI-integrated engineering and operations platform from an empty repository: 17 modules and 6 AI extraction engines in one cloud-deployed portal.",
    highlights: [
      {
        label: 'Enterprise AI Knowledge Base & Text-to-SQL',
        text: 'Multi-modal ingestion (CAD, Excel, PPTX, PDF, Vision) with graph-based retrieval, LLM reranking and cited chat, plus a Text-to-SQL engine for multi-hop reasoning across relational and unstructured data. Estimated to cut document look-up from ~20 minutes to under a minute per question.',
      },
      {
        label: 'Industry Intelligence Platform',
        text: 'Monitors public industry news, project announcements and video content via LLM web research; delivers de-duplicated findings, executive briefings, an opportunity pipeline, trend detection, an entity directory and a RAG assistant with hybrid full-text/vector search. In rollout; designed to save an estimated ~6 hours a week of manual research.',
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
        text: 'Parses unstructured vendor proposals, extracts technical and commercial data, and automates bid-spread leveling, comparison and validation, cutting bid leveling from an estimated ~2 days of manual comparison to under an hour per package.',
      },
      {
        label: 'Operations Platform',
        text: 'Tracks budgets, cost codes, field tickets, purchase orders, invoices and meeting minutes with real-time burn charts, replacing an estimated day of manual consolidation with live dashboards.',
      },
      {
        label: 'Security & Cloud',
        text: 'Microsoft single sign-on with feature- and document-level RBAC; Dockerized AWS deployment with separate staging and production environments.',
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
      'Full-stack engineer on the core platform team, working with a tech lead and senior engineers across Spring Boot microservices, React, React Native and PostgreSQL.',
    highlights: [
      {
        label: 'Scale',
        text: 'Contributed to a social platform that grew to 1,000+ daily active users, shipping features across the backend, web admin and mobile app.',
      },
      {
        label: 'Analytics Dashboard',
        text: 'Built real-time analytics dashboards aggregating 15+ data sources: active users, growth against churn, content and peak activity.',
      },
      {
        label: 'Auth & Governance',
        text: 'Built JWT authentication and role-based access workflows, cutting admin processing time by an estimated 60%.',
      },
      {
        label: 'Component Library',
        text: 'Contributed 50+ React Native/TypeScript components to a shared library for iOS, Android and web; later features were built an estimated 40% faster.',
      },
      {
        label: 'Mentorship',
        text: 'Mentored 3 interns and wrote 20+ technical SOPs, cutting onboarding time by an estimated 40%.',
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