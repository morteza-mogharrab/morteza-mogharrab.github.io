export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  badge: string;
  title: string;
  description: string;
  metrics: ProjectMetric[];
  tags: string[];
  href: string;
  githubUrl: string | null;
  isConfidential: boolean;
}

export interface ProjectsData {
  flagship: Project[];
  openSource: Project[];
}

export const PROJECTS: ProjectsData = {
  flagship: [
    {
      id: 'entrek',
      badge: 'Flagship · Enterprise · Confidential',
      title: 'Entrek Engineering Operations & AI Platform',
      description:
        'AI-integrated operations and knowledge platform for a Calgary oil and gas EPCM firm, built from scratch to replace spreadsheet- and email-based Microsoft 365 workflows. Enterprise RAG with Text-to-SQL, a P&ID copilot, automated engineering reports, bid-spread automation, an industry intelligence module and a full operations portal, deployed on AWS with Microsoft SSO and role-based access control.',
      metrics: [
        { value: '17', label: 'Feature modules' },
        { value: '2 days → <1 hr', label: 'Bid leveling per package' },
        { value: '3 hrs → <10 min', label: 'P&ID equipment lists' },
        { value: '~6 hrs/week', label: 'Market monitoring automated' },
      ],
      tags: [
        'React',
        'TypeScript',
        'FastAPI',
        'PostgreSQL',
        'AWS',
        'Docker',
        'RAG',
        'LLM Agents',
        'Text-to-SQL',
      ],
      href: '/projects/entrek',
      githubUrl: null,
      isConfidential: true,
    },
    {
      id: 'piko',
      badge: 'Enterprise Platform · Mobile · Cross-Platform',
      title: 'Piko Digital Platform',
      description:
        'Full-stack work on a social platform scaled to 1,000+ daily active users — microservices, an analytics dashboard unifying 15+ data sources, JWT + RBAC admin tooling, and a 50+ component React Native library shared across iOS, Android, and web.',
      metrics: [
        { value: '1,000+', label: 'Daily active users' },
        { value: '300%', label: 'Analytics improvement' },
        { value: '60%', label: 'Admin time saved' },
        { value: '3', label: 'Platforms (iOS · Android · Web)' },
      ],
      tags: ['React Native', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'GraphQL', 'Docker'],
      href: '/projects/piko',
      githubUrl: null,
      isConfidential: true,
    },
  ],
  openSource: [
    {
      id: 'aer',
      badge: 'Agentic AI · Open Source · Industrial',
      title: 'AER Industrial Compliance Agent',
      description:
        'LangChain agent autonomously auditing Alberta Energy Regulator compliance — 7-tool orchestration with RAG over AER directives. Cuts 2-hour manual audits to under 30 seconds.',
      metrics: [
        { value: '240×', label: 'Faster than manual' },
        { value: '7', label: 'Orchestrated tools' },
        { value: '<30s', label: 'Full audit time' },
        { value: '2,653', label: 'RAG chunks' },
      ],
      tags: ['Python', 'LangChain', 'GPT-4o', 'ChromaDB', 'RAG', 'Pydantic'],
      href: '/projects/aer-agent',
      githubUrl: 'https://github.com/morteza-mogharrab/aer-compliance-agent',
      isConfidential: false,
    },
    {
      id: 'llm',
      badge: 'AI Engineering · Open Source · Production',
      title: 'Multi-Model LLM Document Intelligence',
      description:
        'Production document extraction pipeline — 450+ records/minute, 98%+ accuracy, three switchable LLM backends (OpenAI, Anthropic, Ollama) with zero code changes.',
      metrics: [
        { value: '450+', label: 'Records / minute' },
        { value: '98%+', label: 'Extraction accuracy' },
        { value: '3', label: 'LLM backends' },
        { value: '$0–$0.50', label: 'Per 1K records' },
      ],
      tags: ['Python', 'OpenAI', 'Anthropic', 'Ollama', 'ThreadPoolExecutor', 'Pydantic'],
      href: '/projects/llm-pipeline',
      githubUrl: 'https://github.com/morteza-mogharrab/llm-document-intelligence',
      isConfidential: false,
    },
  ],
};
