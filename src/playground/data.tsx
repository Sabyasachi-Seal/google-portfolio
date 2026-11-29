export type PlaygroundFeature = {
  id: 'badge' | 'projects' | 'career' | 'community' | 'agent-lab' | 'surprises'
  title: string
  label: string
  url: string
  description: string
  hint: string
  accent: string
  icon: string
}

export const playgroundFeatures: PlaygroundFeature[] = [
  {
    id: 'badge',
    title: 'Flip my ID',
    label: 'Identity.exe',
    url: '/playground/badge',
    description:
      'A verified-human card with a front, a back, and a few things that do not fit on a résumé.',
    hint: 'Click the card. There is another side.',
    accent: '#1a73e8',
    icon: 'badge',
  },
  {
    id: 'projects',
    title: 'Explore selected work',
    label: 'Projects, not just repositories',
    url: '/playground/projects',
    description:
      'Discover AI, cloud and automation projects through the problems they solve and the systems behind them.',
    hint: 'Filter by what you want to build next.',
    accent: '#188038',
    icon: 'grid',
  },
  {
    id: 'career',
    title: 'Query my career',
    label: 'career.sh',
    url: '/playground/career',
    description:
      'An interactive terminal for experience, education and communities. No command-line expertise required.',
    hint: 'Try SELECT * FROM career',
    accent: '#f9ab00',
    icon: 'terminal',
  },
  {
    id: 'community',
    title: 'Beyond the code',
    label: 'The people & places folder',
    url: '/playground/community',
    description:
      'A visual shelf for community, travel, music and the moments between deployments.',
    hint: 'Placeholder gallery, ready for your photographs.',
    accent: '#d93025',
    icon: 'image',
  },
  {
    id: 'agent-lab',
    title: 'Trace an AI agent',
    label: 'Agentic AI, visualized',
    url: '/playground/agent-lab',
    description:
      'Follow a prompt through planning, agents, tools and cloud services in an interactive architecture lab.',
    hint: 'Choose a scenario, then run the trace.',
    accent: '#9334e6',
    icon: 'sparkles',
  },
  {
    id: 'surprises',
    title: 'Nothing to see here…',
    label: 'Probably not a secret',
    url: '/playground/surprises',
    description:
      'A handful of useful shortcuts, useless facts and at least one dinosaur. Curiosity recommended.',
    hint: 'Try the Konami code. Or ask nicely.',
    accent: '#5f6368',
    icon: 'game',
  },
]

export const getFeature = (id: string) =>
  playgroundFeatures.find((feature) => feature.id === id)

export const playgroundSearchRoutes = [
  {
    route: '/playground/badge',
    patterns: ['flip my id', 'id badge', 'identity badge', 'verified human'],
  },
  {
    route: '/playground/projects',
    patterns: ['explore projects', 'project playground', 'selected work'],
  },
  {
    route: '/playground/career',
    patterns: ['career terminal', 'query my career', 'show me your career'],
  },
  {
    route: '/playground/community',
    patterns: ['community gallery', 'community photos', 'beyond the code'],
  },
  {
    route: '/playground/agent-lab',
    patterns: ['agent playground', 'agent pipeline', 'trace an ai agent'],
  },
  {
    route: '/playground/surprises',
    patterns: ['surprise me', 'hidden surprises', 'dino', 'dinosaur'],
  },
  {
    route: '/playground',
    patterns: ['playground', 'open playground', 'show me the playground'],
  },
]

export const matchPlaygroundQuery = (query: string) => {
  const normalized = query.trim().toLowerCase().replace(/[?!.]/g, '')
  return playgroundSearchRoutes.find(({ patterns }) =>
    patterns.some((pattern) => normalized === pattern)
  )?.route
}

export const isAsteroidQuery = (query: string) =>
  [
    'destroy this page',
    'asteroid mode',
    'asteroid destroyer',
    'destroy the website',
    'destroy my website',
    'start asteroid mode',
  ].includes(query.trim().toLowerCase().replace(/[?!.]/g, ''))
