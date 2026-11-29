export type SkillCategory =
  | 'Languages'
  | 'AI & Agents'
  | 'Cloud & DevOps'
  | 'Data & Backend'
  | 'Projects'

export interface SkillNode {
  id: string
  name: string
  category: SkillCategory
  color: string
  icon: string
  description: string
  context: string
  projects: Array<{ name: string; url: string }>
  featured?: boolean
}

const project = (name: string, repository: string) => ({
  name,
  url: `https://github.com/Sabyasachi-Seal/${repository}`,
})

export const skillCategories: Array<'All' | SkillCategory> = [
  'All',
  'Languages',
  'AI & Agents',
  'Cloud & DevOps',
  'Data & Backend',
  'Projects',
]

export const graphNodes: SkillNode[] = [
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    category: 'AI & Agents',
    color: '#bd8cff',
    icon: 'sparkles',
    description:
      'Systems that can reason over a goal, coordinate specialized agents, use tools, and produce a useful action.',
    context:
      'The common thread connecting my recent work in incident remediation, legal research, recruiting, and data-quality assistance.',
    projects: [
      project('LangLawyer', 'LangLawyer'),
      project('ResumeShortlistAI', 'ResumeShortlistAI'),
    ],
    featured: true,
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'AI & Agents',
    color: '#bd8cff',
    icon: 'grid',
    description:
      'Graph-based orchestration for stateful multi-agent workflows.',
    context:
      'Used in LangLawyer to coordinate a supervisor, researcher, analyzer, drafter, and response synthesis workflow.',
    projects: [project('LangLawyer', 'LangLawyer')],
    featured: true,
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'AI & Agents',
    color: '#bd8cff',
    icon: 'grid',
    description:
      'Tools and abstractions for connecting language models to structured tasks and data.',
    context:
      'Supports the legal research and agent-orchestration patterns explored in LangLawyer.',
    projects: [project('LangLawyer', 'LangLawyer')],
  },
  {
    id: 'vertex-ai',
    name: 'Vertex AI',
    category: 'AI & Agents',
    color: '#bd8cff',
    icon: 'sparkles',
    description:
      'Google Cloud’s platform for developing and running machine-learning workflows.',
    context:
      'Applied to predictive pipelines for forecasting failures and supporting network-routing decisions.',
    projects: [],
  },
  {
    id: 'gemini',
    name: 'Gemini & Google ADK',
    category: 'AI & Agents',
    color: '#bd8cff',
    icon: 'sparkles',
    description:
      'Model and agent-development tooling for natural-language, tool-using assistants.',
    context:
      'Used for a data-quality assistant that helps engineers explore thresholds and quality issues in BigQuery.',
    projects: [],
  },
  {
    id: 'bedrock',
    name: 'Amazon Bedrock',
    category: 'AI & Agents',
    color: '#f2c675',
    icon: 'sparkles',
    description: 'AWS-managed foundation-model and generative AI services.',
    context:
      'Powers parts of EmailChat and appears in my technical writing about production AI agents and AWS DevOps workflows.',
    projects: [project('EmailChat', 'EmailChat')],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    color: '#8ab4f8',
    icon: 'terminal',
    description:
      'My primary language for AI systems, backend services, data workflows, and automation.',
    context:
      'Connects most of the graph: agent workflows, predictive pipelines, FastAPI services, data analysis, and community tools.',
    projects: [
      project('ResumeShortlistAI', 'ResumeShortlistAI'),
      project('Certificate-Generator-MLSA', 'Certificate-Generator-MLSA'),
    ],
    featured: true,
  },
  {
    id: 'typescript',
    name: 'TypeScript & React',
    category: 'Languages',
    color: '#8ab4f8',
    icon: 'grid',
    description:
      'The tools behind this interactive portfolio and other web experiences.',
    context:
      'Used for the Google-inspired portfolio, interactive architecture maps, connected skill graph, and project explorers.',
    projects: [project('google-portfolio', 'google-portfolio')],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    color: '#8ab4f8',
    icon: 'terminal',
    description:
      'A language used for computer-science foundations and extensive programming practice.',
    context:
      'My public LeetCode profile predominantly shows Java-based problem solving alongside Python and other languages.',
    projects: [],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Data & Backend',
    color: '#7bc994',
    icon: 'terminal',
    description:
      'A Python framework for building lightweight, production-ready APIs and microservices.',
    context:
      'Used for custom services that connect AI, business logic, and cloud-hosted workflows.',
    projects: [],
  },
  {
    id: 'bigquery',
    name: 'BigQuery & SQL',
    category: 'Data & Backend',
    color: '#7bc994',
    icon: 'grid',
    description:
      'Cloud data analysis and structured querying for operational and quality-related questions.',
    context:
      'Connected to natural-language data-quality assistance, predictive analysis, and telemetry-driven decisions.',
    projects: [],
  },
  {
    id: 'pgvector',
    name: 'pgVector & embeddings',
    category: 'Data & Backend',
    color: '#7bc994',
    icon: 'grid',
    description:
      'Vector storage and semantic retrieval for finding relevant context in unstructured content.',
    context:
      'Used in EmailChat with Titan Embeddings v2 to retrieve relevant email knowledge for conversational answers.',
    projects: [project('EmailChat', 'EmailChat')],
  },
  {
    id: 'gcp',
    name: 'Google Cloud',
    category: 'Cloud & DevOps',
    color: '#8ab4f8',
    icon: 'sun',
    description:
      'The cloud platform connecting my AI, data, deployment, and infrastructure work.',
    context:
      'Vertex AI, BigQuery, Cloud Run, and related tools form the infrastructure behind several recent systems.',
    projects: [],
    featured: true,
  },
  {
    id: 'cloud-run',
    name: 'Cloud Run',
    category: 'Cloud & DevOps',
    color: '#8ab4f8',
    icon: 'sun',
    description:
      'Managed compute for deploying applications and microservices without managing servers.',
    context:
      'Used to deploy custom FastAPI services and cloud-native workflows on Google Cloud.',
    projects: [],
  },
  {
    id: 'aws',
    name: 'AWS',
    category: 'Cloud & DevOps',
    color: '#f2c675',
    icon: 'sun',
    description:
      'Cloud services used for application deployment, automation, and AI-assisted workflows.',
    context:
      'Includes Elastic Beanstalk, S3, Bedrock, and the systems discussed in my AWS technical articles.',
    projects: [project('EmailChat', 'EmailChat')],
    featured: true,
  },
  {
    id: 'azure',
    name: 'Microsoft Azure',
    category: 'Cloud & DevOps',
    color: '#8ab4f8',
    icon: 'sun',
    description:
      'Cloud knowledge developed through certification, community learning, and technical projects.',
    context:
      'Microsoft’s official Student Ambassador feature notes that I passed four Azure exams and used Azure to automate and optimize projects.',
    projects: [],
  },
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'Cloud & DevOps',
    color: '#7bc994',
    icon: 'grid',
    description:
      'Infrastructure as code for repeatable, reviewable cloud provisioning.',
    context:
      'Used to provision Vertex AI Workbench, Cloud Run, and other GCP resources through automated infrastructure workflows.',
    projects: [],
  },
  {
    id: 'cicd',
    name: 'CI/CD & GitLab',
    category: 'Cloud & DevOps',
    color: '#7bc994',
    icon: 'reset',
    description:
      'Automated build, test, integration, and deployment practices.',
    context:
      'Terraform-based infrastructure automation integrated with GitLab CI/CD; earlier work also included Jenkins pipelines.',
    projects: [],
  },
  {
    id: 'langlawyer',
    name: 'LangLawyer',
    category: 'Projects',
    color: '#f28b82',
    icon: 'book',
    description:
      'A multi-agent legal research assistant built with LangGraph and LangChain.',
    context:
      'A supervisor coordinates research, analysis, drafting, and synthesis into structured legal responses.',
    projects: [project('LangLawyer', 'LangLawyer')],
    featured: true,
  },
  {
    id: 'emailchat',
    name: 'EmailChat',
    category: 'Projects',
    color: '#f28b82',
    icon: 'book',
    description:
      'An n8n workflow for querying your own emails using natural language.',
    context:
      'Combines n8n, AWS Bedrock, pgVector, and Titan embeddings with an AI agent and WhatsApp responses.',
    projects: [project('EmailChat', 'EmailChat')],
    featured: true,
  },
  {
    id: 'resume-ai',
    name: 'ResumeShortlistAI',
    category: 'Projects',
    color: '#f28b82',
    icon: 'book',
    description:
      'A multi-agent recruiting workflow for evaluating and shortlisting candidates.',
    context:
      'Uses job descriptions to assess resumes and supports follow-up communication for shortlisted candidates.',
    projects: [project('ResumeShortlistAI', 'ResumeShortlistAI')],
  },
  {
    id: 'certificates',
    name: 'Certificate Generator',
    category: 'Projects',
    color: '#f28b82',
    icon: 'book',
    description:
      'An automation tool for creating and distributing event certificates.',
    context:
      'Built for Microsoft Learn Student Ambassador events to reduce repetitive event-administration work.',
    projects: [
      project('Certificate-Generator-MLSA', 'Certificate-Generator-MLSA'),
    ],
  },
  {
    id: 'community',
    name: 'Community & writing',
    category: 'Projects',
    color: '#f2c675',
    icon: 'people',
    description:
      'Technical writing, mentoring, and open community participation.',
    context:
      'AWS Community Builders, Microsoft Learn Student Ambassadors, Google developer programs, and articles about cloud and AI.',
    projects: [],
  },
]

export interface SkillEdge {
  from: string
  to: string
  relation: string
}

export const skillEdges: SkillEdge[] = [
  { from: 'agentic-ai', to: 'langgraph', relation: 'implemented with' },
  { from: 'agentic-ai', to: 'vertex-ai', relation: 'predictive workflows' },
  { from: 'agentic-ai', to: 'gemini', relation: 'assistant architecture' },
  { from: 'agentic-ai', to: 'bedrock', relation: 'AI-powered email retrieval' },
  { from: 'langgraph', to: 'langchain', relation: 'agent orchestration' },
  { from: 'langgraph', to: 'langlawyer', relation: 'used in project' },
  {
    from: 'langchain',
    to: 'langlawyer',
    relation: 'agent and tool abstractions',
  },
  {
    from: 'langlawyer',
    to: 'agentic-ai',
    relation: 'multi-agent research workflow',
  },
  { from: 'langlawyer', to: 'python', relation: 'implementation language' },

  { from: 'vertex-ai', to: 'gcp', relation: 'runs on Google Cloud' },
  { from: 'vertex-ai', to: 'python', relation: 'pipeline implementation' },
  { from: 'gemini', to: 'gcp', relation: 'model and agent runtime' },
  { from: 'gemini', to: 'bigquery', relation: 'data-quality analysis' },
  { from: 'bedrock', to: 'aws', relation: 'managed model services' },
  { from: 'emailchat', to: 'aws', relation: 'cloud services' },
  { from: 'emailchat', to: 'pgvector', relation: 'semantic email retrieval' },
  { from: 'emailchat', to: 'bedrock', relation: 'Titan embeddings and chat' },
  {
    from: 'emailchat',
    to: 'agentic-ai',
    relation: 'email knowledge assistant',
  },
  { from: 'python', to: 'fastapi', relation: 'backend framework' },
  { from: 'python', to: 'resume-ai', relation: 'multi-agent application' },
  { from: 'python', to: 'certificates', relation: 'community automation' },
  {
    from: 'python',
    to: 'vertex-ai',
    relation: 'data and prediction pipelines',
  },
  { from: 'python', to: 'bigquery', relation: 'data analysis' },
  { from: 'resume-ai', to: 'agentic-ai', relation: 'recruiting workflow' },
  { from: 'fastapi', to: 'cloud-run', relation: 'service deployment' },
  { from: 'cloud-run', to: 'gcp', relation: 'managed runtime' },
  {
    from: 'cloud-run',
    to: 'terraform',
    relation: 'infrastructure provisioning',
  },
  { from: 'terraform', to: 'cicd', relation: 'automated delivery' },
  { from: 'terraform', to: 'gcp', relation: 'infrastructure as code' },
  { from: 'cicd', to: 'cloud-run', relation: 'deployment automation' },
  { from: 'bigquery', to: 'gcp', relation: 'analytics runtime' },
  { from: 'pgvector', to: 'bedrock', relation: 'embedding generation' },
  { from: 'community', to: 'azure', relation: 'certification and learning' },
  { from: 'community', to: 'aws', relation: 'AWS Community Builders' },
  { from: 'community', to: 'gcp', relation: 'developer programs' },
  { from: 'community', to: 'bedrock', relation: 'technical writing' },
  { from: 'community', to: 'python', relation: 'projects and mentoring' },
  { from: 'certificates', to: 'community', relation: 'ambassador resource' },
  { from: 'typescript', to: 'community', relation: 'interactive portfolio' },
  { from: 'java', to: 'community', relation: 'programming practice' },
]
