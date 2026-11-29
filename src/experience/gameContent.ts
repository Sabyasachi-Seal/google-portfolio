export type FactCategory =
  | 'Role'
  | 'AI'
  | 'Cloud'
  | 'Projects'
  | 'Community'
  | 'Beyond code'

export interface ProfileFact {
  id: string
  category: FactCategory
  title: string
  detail: string
  symbol: string
  color: string
  points: number
}

export const profileFacts: ProfileFact[] = [
  {
    id: 'role',
    category: 'Role',
    title: 'GenAI & ML Engineer',
    detail:
      'Sabyasachi works at Tata Consultancy Services in Kolkata, building intelligent and cloud-native systems.',
    symbol: 'SS',
    color: '#8ab4f8',
    points: 100,
  },
  {
    id: 'agents',
    category: 'AI',
    title: 'Agentic AI systems',
    detail:
      'His work includes agent-assisted remediation, natural-language data-quality analysis, and applied machine learning.',
    symbol: '✦',
    color: '#c4a0f5',
    points: 150,
  },
  {
    id: 'prediction',
    category: 'AI',
    title: 'Predictive maintenance',
    detail:
      'He has built predictive pipelines and route-optimization systems using telemetry, Vertex AI, Python, and A* search.',
    symbol: '⌁',
    color: '#c4a0f5',
    points: 150,
  },
  {
    id: 'cloud',
    category: 'Cloud',
    title: 'Cloud-native by default',
    detail:
      'His toolkit includes Google Cloud, Vertex AI, BigQuery, Cloud Run, Terraform, and CI/CD automation.',
    symbol: '☁',
    color: '#8ab4f8',
    points: 100,
  },
  {
    id: 'python',
    category: 'Cloud',
    title: 'Python + infrastructure',
    detail:
      'He combines Python application development with infrastructure as code and deployment automation.',
    symbol: 'Py',
    color: '#8ab4f8',
    points: 100,
  },
  {
    id: 'resume',
    category: 'Projects',
    title: 'ResumeShortlistAI',
    detail:
      'A multi-agent project for evaluating resumes against job descriptions and supporting candidate shortlisting.',
    symbol: '01',
    color: '#7bc994',
    points: 125,
  },
  {
    id: 'legal',
    category: 'Projects',
    title: 'LangLawyer',
    detail:
      'An agent-assisted research project exploring multi-step reasoning and document discovery for complex questions.',
    symbol: '02',
    color: '#7bc994',
    points: 125,
  },
  {
    id: 'certificates',
    category: 'Projects',
    title: 'Certificate Generator',
    detail:
      'A community tool that automates certificate generation and distribution for technical events.',
    symbol: '03',
    color: '#7bc994',
    points: 125,
  },
  {
    id: 'email',
    category: 'Projects',
    title: 'EmailChat',
    detail:
      'An n8n workflow for asking natural-language questions about your own email.',
    symbol: '04',
    color: '#7bc994',
    points: 125,
  },
  {
    id: 'aws',
    category: 'Community',
    title: 'AWS Community Builder',
    detail:
      'He learns, builds, and shares cloud knowledge as part of the AWS Community Builders program.',
    symbol: 'AWS',
    color: '#f2c675',
    points: 175,
  },
  {
    id: 'microsoft',
    category: 'Community',
    title: 'Microsoft Learn Ambassador',
    detail:
      'His community work includes mentoring, student leadership, and practical technical resources for others.',
    symbol: 'M',
    color: '#f2c675',
    points: 175,
  },
  {
    id: 'education',
    category: 'Community',
    title: 'Computer science foundation',
    detail:
      'He completed his Bachelor of Technology in Computer Science at Techno Main Salt Lake in 2024.',
    symbol: 'EDU',
    color: '#f2c675',
    points: 100,
  },
  {
    id: 'writing',
    category: 'Beyond code',
    title: 'Technical writer',
    detail:
      'He writes about AI, AWS, DevOps, automation, and the lessons hidden inside real technical problems.',
    symbol: '✎',
    color: '#f28b82',
    points: 100,
  },
  {
    id: 'music',
    category: 'Beyond code',
    title: 'Music production',
    detail:
      'Beyond engineering, he enjoys producing music and exploring a different kind of creative workflow.',
    symbol: '♫',
    color: '#f28b82',
    points: 150,
  },
  {
    id: 'travel',
    category: 'Beyond code',
    title: 'Travel and curiosity',
    detail:
      'Travel and new places are another way he stays curious beyond the terminal.',
    symbol: '⌖',
    color: '#f28b82',
    points: 150,
  },
  {
    id: 'coffee',
    category: 'Beyond code',
    title: 'Cold coffee, optimized code',
    detail:
      'His personal motto: “I like my coffee cold and my code optimised.”',
    symbol: '☕',
    color: '#f28b82',
    points: 200,
  },
]

export const GAME_DURATION = 60
