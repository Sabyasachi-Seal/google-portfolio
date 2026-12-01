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
    color: '#c58cff',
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
    color: '#c58cff',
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
    color: '#c58cff',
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
    color: '#c58cff',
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
    color: '#c58cff',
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
    color: '#fbbf77',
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
    color: '#72a7ff',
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
    color: '#72a7ff',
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
    color: '#72a7ff',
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
    color: '#5eead4',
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
    color: '#5eead4',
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
    color: '#5eead4',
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
    color: '#72a7ff',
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
    color: '#72a7ff',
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
    color: '#fbbf77',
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
    color: '#72a7ff',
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
    color: '#5eead4',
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
    color: '#5eead4',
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
    color: '#fb7185',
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
    color: '#fb7185',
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
    color: '#fb7185',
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
    color: '#fb7185',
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
    color: '#fbbf77',
    icon: 'people',
    description:
      'Technical writing, mentoring, and open community participation.',
    context:
      'AWS Community Builders, Microsoft Learn Student Ambassadors, Google developer programs, and articles about cloud and AI.',
    projects: [],
  },
]

const extraSkillNodes: SkillNode[] = [
  {
    id: 'docker',
    name: 'Docker & containers',
    category: 'Cloud & DevOps',
    color: '#38bdf8',
    icon: 'grid',
    description:
      'Repeatable application environments and container-based delivery.',
    context:
      'Used in the ERPNext compose stack and the QwiklabsProgressTracker deployment setup.',
    projects: [
      project('pluckcart-erp-docker', 'pluckcart-erp-docker'),
      project('QwiklabsProgressTracker', 'QwiklabsProgressTracker'),
    ],
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    category: 'Cloud & DevOps',
    color: '#a3e635',
    icon: 'reset',
    description:
      'Repository-driven automation for builds, scheduled jobs, and publishing.',
    context:
      'Powers automated repository-view charts and a resume PDF build published to GitHub Pages.',
    projects: [
      project('Repository_Views', 'Repository_Views'),
      project('Resume', 'Resume'),
    ],
  },
  {
    id: 'nodejs',
    name: 'Node.js & Express',
    category: 'Data & Backend',
    color: '#84cc16',
    icon: 'terminal',
    description:
      'JavaScript services and REST APIs for full-stack applications.',
    context:
      'Used by QwiklabsProgressTracker and the MERN shopping application.',
    projects: [
      project('QwiklabsProgressTracker', 'QwiklabsProgressTracker'),
      project('MERN-Shopping', 'MERN-Shopping'),
    ],
  },
  {
    id: 'django',
    name: 'Django',
    category: 'Data & Backend',
    color: '#34d399',
    icon: 'terminal',
    description: 'Python web application structure and server-side workflows.',
    context:
      'Used in the data-leakage prevention application for uploaded PDF and image analysis.',
    projects: [
      project('DataLeakagePreventionSystem', 'DataLeakagePreventionSystem'),
    ],
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Data & Backend',
    color: '#f9a8d4',
    icon: 'terminal',
    description:
      'Lightweight Python web applications and model-backed interfaces.',
    context:
      'Powers the browser interface for the DiabetesPredictor machine-learning project.',
    projects: [project('DiabetesPredictor', 'DiabetesPredictor')],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Data & Backend',
    color: '#4ade80',
    icon: 'grid',
    description: 'Document storage for application data and product catalogs.',
    context:
      'Part of the MERN shopping application with Express, React, and Node.js.',
    projects: [project('MERN-Shopping', 'MERN-Shopping')],
  },
  {
    id: 'sql-databases',
    name: 'MySQL & PostgreSQL',
    category: 'Data & Backend',
    color: '#60a5fa',
    icon: 'grid',
    description:
      'Relational schemas, queries, and transactional application data.',
    context:
      'Used in the PHP sports club system and documented in backend API/schema design work.',
    projects: [
      project('SportsClubManagementSystem', 'SportsClubManagementSystem'),
      project('WK-Assignment', 'WK-Assignment'),
    ],
  },
  {
    id: 'opencv',
    name: 'OpenCV & vision',
    category: 'AI & Agents',
    color: '#f472b6',
    icon: 'search',
    description: 'Image processing and computer-vision pipelines.',
    context:
      'Used for face-mask detection and sensitive-image analysis in the DLP project.',
    projects: [
      project('FaceMaskDetector', 'FaceMaskDetector'),
      project('DataLeakagePreventionSystem', 'DataLeakagePreventionSystem'),
    ],
  },
  {
    id: 'sklearn',
    name: 'scikit-learn & Keras',
    category: 'AI & Agents',
    color: '#fb923c',
    icon: 'sparkles',
    description:
      'Classical machine learning and neural-network model experiments.',
    context:
      'Used across face-mask detection, diabetes risk prediction, and stock-price model comparisons.',
    projects: [
      project('FaceMaskDetector', 'FaceMaskDetector'),
      project('StockMarketPrediction', 'StockMarketPrediction'),
      project('DiabetesPredictor', 'DiabetesPredictor'),
    ],
  },
  {
    id: 'data-analysis',
    name: 'Pandas & visualization',
    category: 'Data & Backend',
    color: '#fde047',
    icon: 'grid',
    description:
      'Exploratory analysis, numerical processing, and visual explanations.',
    context:
      'Used to explore Olympic medal trends and to support predictive data workflows.',
    projects: [
      project('Summer-Olympics-Data-Analysis', 'Summer-Olympics-Data-Analysis'),
    ],
  },
  {
    id: 'automation',
    name: 'Web & API automation',
    category: 'Data & Backend',
    color: '#2dd4bf',
    icon: 'reset',
    description:
      'Browser, API, and repository automation that removes repetitive work.',
    context:
      'Includes Selenium-based coding-solution export, price alerts, and GitHub Actions reporting.',
    projects: [
      project('GitCode', 'GitCode'),
      project('AmazonPriceDropAlert', 'AmazonPriceDropAlert'),
      project('Repository_Views', 'Repository_Views'),
    ],
  },
]

const extraProjectNodes: SkillNode[] = [
  {
    id: 'influencelens',
    name: 'InfluenceLens',
    category: 'Projects',
    color: '#f43f5e',
    icon: 'sparkles',
    description:
      'Structured brand-brief feedback using FastAPI, Gemini, and LlamaIndex.',
    context: 'Combines vector search and LLM feedback with a Next.js frontend.',
    projects: [
      project('InfluenceLens', 'InfluenceLens'),
      project('InfluenceLens-Frontend', 'InfluenceLens-Frontend'),
    ],
  },
  {
    id: 'qwiklabs',
    name: 'Qwiklabs Progress Tracker',
    category: 'Projects',
    color: '#22d3ee',
    icon: 'grid',
    description:
      'A dashboard for Google Cloud Skills Boost badges and lab completion.',
    context:
      'Node.js and Tailwind application with documented container deployment.',
    projects: [project('QwiklabsProgressTracker', 'QwiklabsProgressTracker')],
  },
  {
    id: 'mern-shopping',
    name: 'MERN Shopping',
    category: 'Projects',
    color: '#a3e635',
    icon: 'grid',
    description:
      'A full-stack product catalog, cart, and PayPal checkout application.',
    context:
      'React and Redux frontend backed by Node.js, Express, and MongoDB.',
    projects: [project('MERN-Shopping', 'MERN-Shopping')],
  },
  {
    id: 'dlp',
    name: 'Data Leakage Prevention',
    category: 'Projects',
    color: '#e879f9',
    icon: 'search',
    description:
      'A Django application for detecting sensitive data in uploads.',
    context: 'Scans PDFs and images using OpenCV and PDF-processing tools.',
    projects: [
      project('DataLeakagePreventionSystem', 'DataLeakagePreventionSystem'),
    ],
  },
  {
    id: 'face-mask',
    name: 'Face Mask Detector',
    category: 'Projects',
    color: '#fb7185',
    icon: 'search',
    description: 'A face-mask detection pipeline explained in a notebook.',
    context: 'Uses OpenCV, scikit-learn, PCA, and SVM.',
    projects: [project('FaceMaskDetector', 'FaceMaskDetector')],
  },
  {
    id: 'stock-prediction',
    name: 'Stock Market Prediction',
    category: 'Projects',
    color: '#fb923c',
    icon: 'sparkles',
    description:
      'Stock-price models combining numerical and news-sentiment features.',
    context:
      'Compares Keras and scikit-learn approaches with VADER sentiment features.',
    projects: [project('StockMarketPrediction', 'StockMarketPrediction')],
  },
  {
    id: 'diabetes',
    name: 'Diabetes Predictor',
    category: 'Projects',
    color: '#f9a8d4',
    icon: 'sparkles',
    description: 'A browser-based diabetes-risk prediction application.',
    context:
      'Flask interface backed by a scikit-learn model trained in a notebook.',
    projects: [project('DiabetesPredictor', 'DiabetesPredictor')],
  },
  {
    id: 'olympics',
    name: 'Olympics Data Analysis',
    category: 'Projects',
    color: '#fde047',
    icon: 'grid',
    description:
      'Exploratory analysis of Olympic athletes, sports, and host cities.',
    context: 'Uses pandas, NumPy, and Matplotlib to explain trends visually.',
    projects: [
      project('Summer-Olympics-Data-Analysis', 'Summer-Olympics-Data-Analysis'),
    ],
  },
  {
    id: 'certificate-v2',
    name: 'Certificate Generator V2',
    category: 'Projects',
    color: '#fbbf24',
    icon: 'book',
    description:
      'A serverless rebuild for generating and emailing event certificates.',
    context: 'Uses Vercel, XHTML2PDF, and Resend for document delivery.',
    projects: [
      project('Certificate-Generator-MLSA-V2', 'Certificate-Generator-MLSA-V2'),
    ],
  },
  {
    id: 'repository-views',
    name: 'Repository Views',
    category: 'Projects',
    color: '#a3e635',
    icon: 'grid',
    description: 'Automated repository-view statistics rendered as SVG charts.',
    context:
      'GitHub Actions collects repository insights and commits generated reports.',
    projects: [project('Repository_Views', 'Repository_Views')],
  },
  {
    id: 'resume-pipeline',
    name: 'Automated Resume',
    category: 'Projects',
    color: '#c4b5fd',
    icon: 'book',
    description: 'A LaTeX resume compiled and published automatically.',
    context:
      'Every push builds the PDF with GitHub Actions and publishes it to GitHub Pages.',
    projects: [project('Resume', 'Resume')],
  },
  {
    id: 'gitcode',
    name: 'GitCode',
    category: 'Projects',
    color: '#2dd4bf',
    icon: 'terminal',
    description: 'Coding-solution export and repository automation.',
    context:
      'Uses Python, Selenium, OAuth, and Git automation to organize public solutions.',
    projects: [project('GitCode', 'GitCode')],
  },
  {
    id: 'attendance',
    name: 'Attendance Tracker',
    category: 'Projects',
    color: '#4ade80',
    icon: 'grid',
    description: 'Attendance collection synchronized with Google Sheets.',
    context: 'A Colab workflow using gspread and Google Drive integration.',
    projects: [project('Attendance-Tracker', 'Attendance-Tracker')],
  },
  {
    id: 'sports-club',
    name: 'Sports Club Management',
    category: 'Projects',
    color: '#60a5fa',
    icon: 'grid',
    description:
      'Member, payment, and administration workflows for a sports club.',
    context:
      'A PHP and MySQL LAMP application with an administration dashboard.',
    projects: [
      project('SportsClubManagementSystem', 'SportsClubManagementSystem'),
    ],
  },
  {
    id: 'networking-lab',
    name: 'Networking Lab',
    category: 'Projects',
    color: '#818cf8',
    icon: 'terminal',
    description: 'Client/server networking experiments in C.',
    context:
      'TCP, UDP, Unix sockets, and message queues from systems coursework.',
    projects: [project('NetworkingLab-PCC-CS692', 'NetworkingLab-PCC-CS692')],
  },
  {
    id: 'tic-tac-toe',
    name: 'Tic-Tac-Toe AI',
    category: 'Projects',
    color: '#c084fc',
    icon: 'grid',
    description: 'A visual minimax game-playing experiment.',
    context: 'A Tkinter interface exposes the search process move by move.',
    projects: [
      project('Tic-Tac-Toe-AI-Visualized', 'Tic-Tac-Toe-AI-Visualized'),
    ],
  },
  {
    id: 'price-alert',
    name: 'Amazon Price Alert',
    category: 'Projects',
    color: '#fb923c',
    icon: 'reset',
    description: 'Automated price monitoring and deal notifications.',
    context: 'BeautifulSoup scraping, CSV logging, and email alerts.',
    projects: [project('AmazonPriceDropAlert', 'AmazonPriceDropAlert')],
  },
  {
    id: 'erpnext',
    name: 'ERPNext Docker',
    category: 'Projects',
    color: '#38bdf8',
    icon: 'grid',
    description: 'A containerized ERPNext application stack.',
    context:
      'Docker Compose orchestrates Frappe/ERPNext, MariaDB, Redis, and workers.',
    projects: [project('pluckcart-erp-docker', 'pluckcart-erp-docker')],
  },
  {
    id: 'java-dsa',
    name: 'Java DSA Practice',
    category: 'Projects',
    color: '#f87171',
    icon: 'terminal',
    description: 'Organized data-structures and algorithms practice.',
    context:
      'Java implementations covering arrays, trees, graphs, dynamic programming, and backtracking.',
    projects: [project('CodingInJava', 'CodingInJava')],
  },
  {
    id: 'voice-dino',
    name: 'Voice-Controlled Dino',
    category: 'Projects',
    color: '#67e8f9',
    icon: 'sparkles',
    description: 'A browser game controlled with spoken commands.',
    context: 'Uses the Web Speech API as an alternative input method.',
    projects: [project('ObedientDino', 'ObedientDino')],
  },
]

graphNodes.push(...extraSkillNodes, ...extraProjectNodes)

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

const extraSkillEdges: SkillEdge[] = [
  { from: 'influencelens', to: 'gemini', relation: 'structured AI feedback' },
  { from: 'influencelens', to: 'fastapi', relation: 'feedback API' },
  { from: 'influencelens', to: 'langchain', relation: 'LlamaIndex retrieval' },
  { from: 'influencelens', to: 'typescript', relation: 'Next.js frontend' },
  { from: 'influencelens', to: 'docker', relation: 'container setup' },
  { from: 'qwiklabs', to: 'nodejs', relation: 'Express application' },
  { from: 'qwiklabs', to: 'docker', relation: 'container deployment' },
  { from: 'qwiklabs', to: 'gcp', relation: 'Cloud Skills Boost' },
  { from: 'qwiklabs', to: 'cloud-run', relation: 'documented deployment' },
  { from: 'qwiklabs', to: 'azure', relation: 'App Service deployment' },
  { from: 'mern-shopping', to: 'nodejs', relation: 'Express REST API' },
  { from: 'mern-shopping', to: 'mongodb', relation: 'product data' },
  { from: 'mern-shopping', to: 'typescript', relation: 'React application' },
  { from: 'dlp', to: 'django', relation: 'web application' },
  { from: 'dlp', to: 'opencv', relation: 'sensitive-image analysis' },
  { from: 'dlp', to: 'python', relation: 'processing workflows' },
  { from: 'face-mask', to: 'opencv', relation: 'image processing' },
  { from: 'face-mask', to: 'sklearn', relation: 'PCA and SVM' },
  { from: 'stock-prediction', to: 'sklearn', relation: 'model comparison' },
  {
    from: 'stock-prediction',
    to: 'data-analysis',
    relation: 'feature analysis',
  },
  { from: 'diabetes', to: 'flask', relation: 'browser interface' },
  { from: 'diabetes', to: 'sklearn', relation: 'risk model' },
  { from: 'diabetes', to: 'azure', relation: 'documented web deployment' },
  { from: 'olympics', to: 'data-analysis', relation: 'exploratory analysis' },
  { from: 'olympics', to: 'python', relation: 'notebook implementation' },
  {
    from: 'certificate-v2',
    to: 'certificates',
    relation: 'serverless rebuild',
  },
  { from: 'certificate-v2', to: 'community', relation: 'event resource' },
  { from: 'certificate-v2', to: 'automation', relation: 'document delivery' },
  {
    from: 'repository-views',
    to: 'github-actions',
    relation: 'scheduled reporting',
  },
  {
    from: 'repository-views',
    to: 'nodejs',
    relation: 'Octokit and chart generation',
  },
  {
    from: 'repository-views',
    to: 'automation',
    relation: 'GitHub API workflow',
  },
  {
    from: 'resume-pipeline',
    to: 'github-actions',
    relation: 'PDF build automation',
  },
  { from: 'resume-pipeline', to: 'cicd', relation: 'push-to-publish workflow' },
  {
    from: 'gitcode',
    to: 'automation',
    relation: 'Selenium and Git automation',
  },
  { from: 'gitcode', to: 'python', relation: 'implementation language' },
  {
    from: 'attendance',
    to: 'automation',
    relation: 'spreadsheet synchronization',
  },
  { from: 'attendance', to: 'python', relation: 'Colab implementation' },
  { from: 'attendance', to: 'gcp', relation: 'Google Drive and Sheets' },
  { from: 'sports-club', to: 'sql-databases', relation: 'MySQL records' },
  {
    from: 'networking-lab',
    to: 'java-dsa',
    relation: 'systems and algorithms practice',
  },
  { from: 'tic-tac-toe', to: 'python', relation: 'Tkinter implementation' },
  { from: 'tic-tac-toe', to: 'java-dsa', relation: 'minimax and algorithms' },
  {
    from: 'price-alert',
    to: 'automation',
    relation: 'scraping and email alerts',
  },
  { from: 'price-alert', to: 'python', relation: 'bot implementation' },
  { from: 'erpnext', to: 'docker', relation: 'multi-service stack' },
  { from: 'erpnext', to: 'sql-databases', relation: 'MariaDB persistence' },
  { from: 'java-dsa', to: 'java', relation: 'algorithm implementations' },
  {
    from: 'voice-dino',
    to: 'automation',
    relation: 'browser speech interaction',
  },
  {
    from: 'voice-dino',
    to: 'community',
    relation: 'accessible input experiment',
  },
  { from: 'docker', to: 'cicd', relation: 'repeatable delivery' },
  { from: 'github-actions', to: 'cicd', relation: 'repository automation' },
  { from: 'nodejs', to: 'typescript', relation: 'JavaScript stack' },
  { from: 'django', to: 'python', relation: 'Python web framework' },
  { from: 'flask', to: 'python', relation: 'Python web framework' },
  { from: 'mongodb', to: 'nodejs', relation: 'application data layer' },
  { from: 'sql-databases', to: 'bigquery', relation: 'relational querying' },
  { from: 'opencv', to: 'python', relation: 'vision pipelines' },
  { from: 'sklearn', to: 'python', relation: 'model implementation' },
  { from: 'data-analysis', to: 'python', relation: 'analysis notebooks' },
  {
    from: 'data-analysis',
    to: 'vertex-ai',
    relation: 'predictive data workflows',
  },
  { from: 'automation', to: 'python', relation: 'automation scripts' },
  { from: 'automation', to: 'github-actions', relation: 'scheduled workflows' },
]

skillEdges.push(...extraSkillEdges)
