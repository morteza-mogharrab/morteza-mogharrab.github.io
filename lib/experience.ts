export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  type: string;
  location: string;
  period: string;
  isCurrent: boolean;
  description: string[];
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

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'entrek',
    company: 'Entrek Engineering Ltd.',
    title: 'Software Systems & AI Developer',
    type: 'Permanent Full-time',
    location: 'Calgary, Alberta',
    period: 'Apr 2026 – Present',
    isCurrent: true,
    description: [
      'Building the complete technical platform for a Calgary oil and gas engineering firm from an empty repository: AI tools that turn engineering documents, P&IDs, and vendor bids into searchable, structured, auditable data, deployed to production on AWS.',
      'Enterprise AI Knowledge Base & Text-to-SQL: multi-modal ingestion pipeline (CAD, Excel, PPTX, PDF, Vision) with graph-based retrieval, LLM reranking, and citation-grounded chat. A Text-to-SQL reasoning engine lets agents query relational databases and unstructured documents together via multi-hop reasoning.',
      'P&ID Intelligence Copilot: deterministic DXF parsing and topology mapping combined with LLM agents to automate equipment extraction and complex process safety audits.',
      'Automated Engineering Reports (DBM): AI-driven Design Basis Memorandum rewriting engine plus an interactive Report Studio to generate, revise, and export (DOCX/PDF) technical reports.',
      'Procurement & Bid Automation: AI engines that parse unstructured vendor proposals, extract technical and commercial data, and automate bid-spread leveling, comparison, and validation.',
      'Full-Stack Operations Platform: secure, end-to-end system tracking project budgets, cost codes, field tickets, purchase orders, and invoices, with real-time financial burn charts and an extensive React/TypeScript component library.',
      'Security & Cloud: Microsoft SSO (Azure AD) with feature-level and document-level RBAC; scalable AWS deployment on Docker, EC2, RDS, and S3 with fully separated staging and production environments.',
    ],
    tags: [
      'Python',
      'FastAPI',
      'PostgreSQL',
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
    description: [
      "Applied R&D period building domain-specific AI systems for Alberta's industrial sector.",
      'AER Compliance Agent: LangChain agentic system orchestrating 7 tools (ChromaDB RAG, equipment DB, email, calendar, maintenance logging) to run autonomous compliance audits. Cut audit cycles from 2 hours to 30 seconds.',
      'LLM Document Intelligence Pipeline: hybrid inference engine processing 1,000+ structured records concurrently across OpenAI, Anthropic, and local Ollama. 450+ records/minute with thread-safe rate limiting.',
      'Marketing Automation: n8n pipeline integrating Gemini and GPT-4 Vision, producing 200+ assets/day at a 97.5% cost reduction vs. manual production.',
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
    description: [
      'Worked across the full stack of a core social platform: microservice architecture, frontend, mobile, data layer, and operations.',
      'Helped scale the platform to 1,000+ daily active users through microservice architecture and full-stack engineering.',
      'Built a real-time analytics dashboard aggregating 15+ data sources → 300% improvement in analytics.',
      'Automated JWT auth + RBAC user governance → 60% reduction in administrative processing time.',
      'Architected 50+ reusable React Native/TypeScript components for iOS, Android, and web → 40% faster development cycles.',
      'Mentored 3 interns and authored 20+ technical SOPs → 40% faster developer onboarding.',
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
    award: "Graduate Course-based Master's Community Engagement Award · Mar 2025",
  },
];
