export type ProjectCategory = 'AI' | 'Cloud' | 'Automation' | 'Web'

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'AI',
  'Cloud',
  'Automation',
  'Web',
]

export interface ProjectItem {
  id: string
  name: string
  category: ProjectCategory
  summary: string
  description: string
  stack: string[]
  accent: string
  repo: string
  demo?: string
  demoLabel?: string
  index: string
  image?: string
  imageAlt?: string
}

export const projects: ProjectItem[] = [
  {
    id: 'resume-shortlist',
    name: 'ResumeShortlistAI',
    category: 'AI' as ProjectCategory,
    summary:
      'Multi-agent resume screening that turns a job description into a structured shortlist.',
    description:
      'An AI-assisted recruiting workflow that evaluates resumes against job descriptions and supports follow-up communication for shortlisted candidates.',
    stack: ['Multi-agent AI', 'Python', 'Automation'],
    accent: '#1a73e8',
    repo: 'https://github.com/Sabyasachi-Seal/ResumeShortlistAI',
    demo: 'https://youtu.be/-VPYyvuyF24',
    demoLabel: 'Watch the walkthrough',
    index: '01',
  },
  {
    id: 'lang-lawyer',
    name: 'LangLawyer',
    category: 'AI' as ProjectCategory,
    summary:
      'An agent-assisted approach to making legal research easier to navigate.',
    description:
      'A LangGraph-powered legal research assistant that coordinates a supervisor, researcher, analyzer, and drafter to turn legal queries into structured insights and draft responses.',
    stack: ['LangChain', 'LangGraph', 'Multi-agent AI'],
    image: '/images/portfolio/langlawyer.jpg',
    imageAlt:
      'LangGraph Studio showing the LangLawyer multi-agent research workflow',
    accent: '#9334e6',
    repo: 'https://github.com/Sabyasachi-Seal/LangLawyer',
    index: '02',
  },
  {
    id: 'certificate-generator',
    name: 'Certificate Generator',
    category: 'Automation' as ProjectCategory,
    summary:
      'Event administration without the repetitive certificate-making marathon.',
    description:
      'A tool created for Microsoft Learn Student Ambassador events that generates participant certificates and helps organizers distribute them at scale.',
    stack: ['Python', 'Community', 'Automation'],
    accent: '#188038',
    repo: 'https://github.com/Sabyasachi-Seal/Certificate-Generator-MLSA',
    demo: 'https://mlsa.sabyasachiseal.com/',
    demoLabel: 'Open the tool',
    index: '03',
  },
  {
    id: 'email-chat',
    name: 'EmailChat',
    category: 'AI' as ProjectCategory,
    summary: 'A conversational layer for finding answers in your own inbox.',
    description:
      'An n8n workflow that combines AWS Bedrock, pgVector, and Titan embeddings to retrieve email knowledge and answer natural-language questions through an AI agent.',
    stack: ['n8n', 'AWS Bedrock', 'pgVector'],
    image: '/images/portfolio/emailchat-workflow.jpg',
    imageAlt:
      'The EmailChat n8n workflow with AI agent and email knowledge retrieval',
    accent: '#e8710a',
    repo: 'https://github.com/Sabyasachi-Seal/EmailChat',
    index: '04',
  },
  {
    id: 'git-code',
    name: 'GitCode',
    category: 'Web' as ProjectCategory,
    summary:
      'A bridge between coding practice and a public record of your solutions.',
    description:
      'A browser-assisted workflow for exporting solutions from programming platforms to GitHub, making practice easier to organize and share.',
    stack: ['JavaScript', 'Browser extension', 'GitHub'],
    accent: '#202124',
    repo: 'https://github.com/Sabyasachi-Seal/GitCode',
    index: '05',
  },
  {
    id: 'attendance-tracker',
    name: 'Attendance Tracker',
    category: 'Automation' as ProjectCategory,
    summary: 'Less time counting names; more time running the event.',
    description:
      'A spreadsheet-connected utility that streamlines attendance collection and reporting using familiar Google Workspace tools.',
    stack: ['Python', 'Google Sheets', 'Colab'],
    accent: '#d93025',
    repo: 'https://github.com/Sabyasachi-Seal/Attendance-Tracker',
    index: '06',
  },
]

export const careerEntries = [
  {
    period: 'Nov 2024 — present',
    role: 'Systems Engineer · GenAI and ML',
    organization: 'Tata Consultancy Services',
    location: 'Kolkata, India',
    detail:
      'Building predictive, agentic and cloud-native systems, with experience across Vertex AI, FastAPI, BigQuery, Terraform and CI/CD.',
    skills: ['Python', 'Vertex AI', 'GCP', 'Terraform'],
  },
  {
    period: 'Nov 2022 — Oct 2024',
    role: 'Software Developer Intern',
    organization: 'Webknot Technologies',
    location: 'Remote',
    detail:
      'Worked on AI agents, backend data workflows and deployment automation using Python, AWS services and Jenkins.',
    skills: ['Python', 'AWS', 'Jenkins'],
  },
  {
    period: '2020 — 2024',
    role: 'Bachelor of Technology, Computer Science',
    organization: 'Techno Main Salt Lake',
    location: 'Kolkata, India',
    detail:
      'Studied computer science and engineering while participating in developer communities, events and student technology initiatives.',
    skills: ['Computer Science', 'Developer communities'],
  },
]

export const communities = [
  {
    name: 'AWS Community Builders',
    detail:
      'Learning, building and sharing cloud knowledge with the AWS community.',
    url: 'https://builder.aws.com/community/@seal',
  },
  {
    name: 'Microsoft Learn Student Ambassadors',
    detail:
      'Student leadership, mentoring and community-focused technical projects.',
    url: 'https://techcommunity.microsoft.com/blog/studentdeveloperblog/meet-a-recent-microsoft-learn-student-ambassador-graduate-sabyasachi-seal/4356112',
  },
  {
    name: 'Google Developer Student Clubs',
    detail:
      'Cloud and DevOps leadership through workshops and student developer initiatives.',
    url: 'https://github.com/Sabyasachi-Seal',
  },
]

export interface GalleryItem {
  id: string
  title: string
  category: string
  caption: string
  icon: string
  color: string
  image?: string
  imageAlt?: string
  sourceLabel: string
  sourceUrl: string
  meta?: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'connected-stack',
    title: 'The connected stack',
    category: 'Skills',
    caption:
      'A connected view of the technologies behind Sabyasachi’s work: languages, agent frameworks, cloud infrastructure, backend systems, and the projects that bring them together.',
    icon: 'sparkles',
    color: '#9334e6',
    image: '/images/portfolio/langlawyer.jpg',
    imageAlt:
      'LangGraph workflow illustrating connected agent roles in LangLawyer',
    sourceLabel: 'Explore the connected skills graph',
    sourceUrl: '/skills',
    meta: 'SKILLS · CONNECTED SYSTEMS',
  },
  {
    id: 'microsoft-community',
    title: 'Gold in the community',
    category: 'Community',
    caption:
      'Microsoft featured Sabyasachi as a recent Gold Microsoft Learn Student Ambassador graduate. In the interview, he discusses community leadership, mentoring, Azure, and the Certificate Generator that grew from a small project into a useful resource for other ambassadors.',
    icon: 'people',
    color: '#1a73e8',
    image: '/images/portfolio/microsoft-feature.jpg',
    imageAlt:
      'Microsoft Learn Student Ambassador Gold feature for Sabyasachi Seal',
    sourceLabel: 'Read the Microsoft feature',
    sourceUrl:
      'https://techcommunity.microsoft.com/blog/studentdeveloperblog/meet-a-recent-microsoft-learn-student-ambassador-graduate-sabyasachi-seal/4356112',
    meta: 'MICROSOFT LEARN · GOLD MILESTONE',
  },
  {
    id: 'travel-yak',
    title: 'A story from the mountains',
    category: 'Travel',
    caption:
      'A photograph from Sabyasachi’s travels, featured by Microsoft as “Sabyasachi on a Yak.” A useful reminder that there is life beyond localhost, even for people who love cloud computing.',
    icon: 'mountain',
    color: '#188038',
    image: '/images/portfolio/microsoft-yak.jpg',
    imageAlt: 'Sabyasachi Seal sitting on a yak during his travels',
    sourceLabel: 'Photo via the Microsoft feature',
    sourceUrl:
      'https://techcommunity.microsoft.com/blog/studentdeveloperblog/meet-a-recent-microsoft-learn-student-ambassador-graduate-sabyasachi-seal/4356112',
    meta: 'TRAVEL · FEATURED BY MICROSOFT',
  },
  {
    id: 'langlawyer',
    title: 'Agents with a plan',
    category: 'AI & Agents',
    caption:
      'LangLawyer uses a supervisor, researcher, analyzer, and drafter to turn legal questions into structured research and draft responses. This is the actual LangGraph Studio workflow from the project.',
    icon: 'sparkles',
    color: '#9334e6',
    image: '/images/portfolio/langlawyer.jpg',
    imageAlt:
      'LangGraph Studio showing the LangLawyer supervisor, researcher, analyzer, and drafter workflow',
    sourceLabel: 'Explore LangLawyer on GitHub',
    sourceUrl: 'https://github.com/Sabyasachi-Seal/LangLawyer',
    meta: 'LANGGRAPH · LANGCHAIN · MULTI-AGENT AI',
  },
  {
    id: 'emailchat',
    title: 'When email becomes a conversation',
    category: 'AI & Agents',
    caption:
      'EmailChat connects an n8n workflow, AWS Bedrock, pgVector, and Titan embeddings to retrieve email context and answer natural-language questions. This is the actual workflow behind the project.',
    icon: 'sparkles',
    color: '#e8710a',
    image: '/images/portfolio/emailchat-workflow.jpg',
    imageAlt:
      'The n8n workflow for EmailChat, including an AI agent and email knowledge retrieval',
    sourceLabel: 'Explore EmailChat on GitHub',
    sourceUrl: 'https://github.com/Sabyasachi-Seal/EmailChat',
    meta: 'N8N · AWS BEDROCK · PGVECTOR',
  },
  {
    id: 'email-demo',
    title: 'Ask the inbox, get an answer',
    category: 'Projects',
    caption:
      'A real WhatsApp conversation from EmailChat: a natural-language question about a bill becomes a structured summary and a suggested next step, powered by the email-knowledge workflow.',
    icon: 'book',
    color: '#188038',
    image: '/images/portfolio/emailchat-demo.jpg',
    imageAlt:
      'WhatsApp conversation showing EmailChat summarizing a bill and recommending a next step',
    sourceLabel: 'See the project and technical details',
    sourceUrl: 'https://github.com/Sabyasachi-Seal/EmailChat',
    meta: 'AI ASSISTANT · REAL PROJECT DEMO',
  },
  {
    id: 'certificate-community',
    title: 'A small tool with a real impact',
    category: 'Community',
    caption:
      'The Certificate Generator began as a personal project for Student Ambassadors and became a widely useful resource. Microsoft’s feature describes how it grew through innovation, persistence, and community engagement.',
    icon: 'people',
    color: '#f9ab00',
    sourceLabel: 'Open Certificate Generator on GitHub',
    sourceUrl: 'https://github.com/Sabyasachi-Seal/Certificate-Generator-MLSA',
    meta: 'COMMUNITY · AUTOMATION · CERTIFICATES',
  },
]

export const agentScenarios = [
  {
    id: 'incident',
    name: 'Incident remediation',
    summary:
      'Turn an operational error into an investigated, documented resolution.',
    prompt: 'A service reports repeated SAP errors. Investigate and remediate.',
    response:
      'The incident is correlated, a ticket is documented, and a guarded remediation workflow is prepared for review.',
    nodes: [
      {
        id: 'prompt',
        name: 'Signal',
        type: 'Input',
        description:
          'An alert or operator prompt provides the incident context.',
        tech: 'Logs · Alerts',
      },
      {
        id: 'plan',
        name: 'Plan',
        type: 'Reasoning',
        description:
          'A planner breaks the incident into investigation and remediation steps.',
        tech: 'Agent framework',
      },
      {
        id: 'agents',
        name: 'Agents',
        type: 'Orchestration',
        description:
          'Specialized agents inspect errors, correlate context and suggest next actions.',
        tech: 'Microsoft Agent Framework',
      },
      {
        id: 'tools',
        name: 'Tools',
        type: 'Action',
        description:
          'Guarded tools query systems, create an ITSM ticket and execute approved actions.',
        tech: 'ITSM · APIs',
      },
      {
        id: 'cloud',
        name: 'Cloud',
        type: 'Runtime',
        description:
          'Managed services provide the runtime, model access and observability layer.',
        tech: 'Cloud Run · Gemini',
      },
    ],
  },
  {
    id: 'quality',
    name: 'Data-quality assistant',
    summary: 'Let data engineers investigate quality using natural language.',
    prompt: 'Which data-quality thresholds need attention today?',
    response:
      'Relevant checks are gathered, translated into a safe query workflow and summarized with actionable threshold suggestions.',
    nodes: [
      {
        id: 'prompt',
        name: 'Question',
        type: 'Input',
        description: 'A data engineer asks about quality in plain language.',
        tech: 'Natural language',
      },
      {
        id: 'plan',
        name: 'Plan',
        type: 'Reasoning',
        description:
          'The assistant identifies the datasets and checks needed to answer.',
        tech: 'Google ADK',
      },
      {
        id: 'agents',
        name: 'Agents',
        type: 'Orchestration',
        description:
          'Agents coordinate metadata discovery, threshold analysis and explanation.',
        tech: 'Specialized agents',
      },
      {
        id: 'tools',
        name: 'Tools',
        type: 'Action',
        description:
          'Controlled query and metadata tools retrieve relevant evidence.',
        tech: 'BigQuery · SQL',
      },
      {
        id: 'cloud',
        name: 'Cloud',
        type: 'Runtime',
        description:
          'Cloud services process data and return a grounded, explainable answer.',
        tech: 'GCP · Gemini',
      },
    ],
  },
  {
    id: 'prediction',
    name: 'Predictive maintenance',
    summary:
      'Use telemetry to anticipate failures and improve routing decisions.',
    prompt: 'Which towers need attention before service degrades?',
    response:
      'The workflow identifies risk signals, ranks sites needing attention and provides route-optimization context.',
    nodes: [
      {
        id: 'prompt',
        name: 'Telemetry',
        type: 'Input',
        description:
          'Live tower and network telemetry enters the prediction workflow.',
        tech: 'Time-series data',
      },
      {
        id: 'plan',
        name: 'Plan',
        type: 'Reasoning',
        description:
          'The workflow selects the features and forecasting steps required.',
        tech: 'Pandas · NumPy',
      },
      {
        id: 'agents',
        name: 'Agents',
        type: 'Orchestration',
        description:
          'Prediction and route-analysis components combine their findings.',
        tech: 'ML pipeline',
      },
      {
        id: 'tools',
        name: 'Tools',
        type: 'Action',
        description:
          'Forecasting and A* route optimization produce ranked recommendations.',
        tech: 'Vertex AI · A*',
      },
      {
        id: 'cloud',
        name: 'Cloud',
        type: 'Runtime',
        description:
          'Cloud infrastructure coordinates training, inference and operational delivery.',
        tech: 'Vertex AI · BigQuery',
      },
    ],
  },
]
