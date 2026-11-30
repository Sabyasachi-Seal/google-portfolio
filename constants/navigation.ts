import {
  book,
  bookActive,
  finance,
  financeActive,
  image,
  imageActive,
  search,
  searchActive,
  video,
  videoActive,
} from 'src/components/Header/icons'
import type { ReactNode } from 'react'

export interface SiteRoute {
  id: string
  label: string
  title: string
  description: string
  route: string
  iconName: string
  icon?: ReactNode
  activeIcon?: ReactNode
}

export const siteRoutes: SiteRoute[] = [
  {
    id: 'overview',
    label: 'Overview',
    title: 'Portfolio overview',
    description: 'Role, engineering outcomes, and ways to explore',
    route: '/',
    iconName: 'search',
    icon: search,
    activeIcon: searchActive,
  },
  {
    id: 'journey',
    label: 'Journey',
    title: 'Explore my journey',
    description: 'Experience, education, and developer communities',
    route: '/playground/career',
    iconName: 'terminal',
    icon: video,
    activeIcon: videoActive,
  },
  {
    id: 'projects',
    label: 'Projects',
    title: 'Explore selected work',
    description: 'AI, cloud, automation, and web projects with real sources',
    route: '/playground/projects',
    iconName: 'grid',
    icon: image,
    activeIcon: imageActive,
  },
  {
    id: 'skills',
    label: 'Skills',
    title: 'Explore the connected stack',
    description: 'Evidence-backed technology relationships in 2D and 3D',
    route: '/skills',
    iconName: 'grid',
    icon: finance,
    activeIcon: financeActive,
  },
  {
    id: 'lab',
    label: 'Build Log',
    title: 'Read the engineering build log',
    description:
      'Problems, architecture decisions, evidence, and verified outcomes',
    route: '/playground/agent-lab',
    iconName: 'sparkles',
    icon: book,
    activeIcon: bookActive,
  },
  {
    id: 'playground',
    label: 'Playground',
    title: 'Open the interactive playground',
    description: 'ID card, projects, career, community, games, and surprises',
    route: '/playground',
    iconName: 'game',
    icon: search,
    activeIcon: searchActive,
  },
]

export const resourceRoutes: SiteRoute[] = [
  {
    id: 'writing',
    label: 'Blogs',
    title: 'Read technical writing',
    description: 'Articles about AI, AWS, DevOps, and cloud',
    route: '/blogs',
    iconName: 'book',
  },
  {
    id: 'videos',
    label: 'Videos',
    title: 'Watch project videos',
    description: 'Walkthroughs, demonstrations, and technical videos',
    route: '/videos',
    iconName: 'play',
  },
  {
    id: 'community',
    label: 'Community',
    title: 'Beyond localhost',
    description: 'Community, travel, photography, and life beyond code',
    route: '/playground/community',
    iconName: 'image',
  },
  {
    id: 'badge',
    label: 'ID card',
    title: 'Meet the human behind the systems',
    description: 'Tilt, drag, and flip an interactive identity badge',
    route: '/#identity',
    iconName: 'badge',
  },
  {
    id: 'surprises',
    label: 'Surprises',
    title: 'Find the small surprises',
    description: 'Playful queries, shortcuts, and a familiar dinosaur',
    route: '/playground/surprises',
    iconName: 'game',
  },
]

export const isRouteActive = (pathname: string, route: string) => {
  if (route === '/') return pathname === '/'
  if (route === '/playground') {
    return (
      pathname === '/playground' ||
      [
        '/playground/badge',
        '/playground/community',
        '/playground/surprises',
      ].includes(pathname)
    )
  }
  return pathname === route
}

export const primaryNavigationRoutes = [...siteRoutes, ...resourceRoutes]
