import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useExperience } from './ExperienceContext'
import { PointerTilt } from './PointerTilt'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from './InteractiveHome.module.scss'

const discoveryItems = [
  {
    title: 'Selected work',
    description: 'See what happens when a side project becomes a system.',
    href: '/playground/projects',
    icon: 'grid',
    color: '#55ad6d',
    tag: 'PROJECTS',
    footer: 'AI · cloud · automation',
  },
  {
    title: 'My journey',
    description: 'A career timeline you can actually query.',
    href: '/playground/career',
    icon: 'terminal',
    color: '#f9ab00',
    tag: 'JOURNEY',
    footer: 'experience · education · community',
  },
  {
    title: 'Build Log',
    description: 'Understand the decisions behind real engineering work.',
    href: '/playground/agent-lab',
    icon: 'sparkles',
    color: '#bd8cff',
    tag: 'LAB',
    footer: 'problems · choices · evidence · outcomes',
  },
  {
    title: 'Beyond localhost',
    description: 'The people, places, and stories behind the code.',
    href: '/playground/community',
    icon: 'image',
    color: '#f28b82',
    tag: 'COMMUNITY',
    footer: 'a more human kind of profile',
  },
]

interface InteractiveHomeProps {
  query?: string
  onSuggestionClick?: (query: string) => void
}

export const InteractiveHome: React.FC<InteractiveHomeProps> = ({
  query = '',
  onSuggestionClick,
}) => {
  const { startAsteroid, openPalette } = useExperience()
  const [expanded, setExpanded] = useState(false)
  const suggestion = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return null
    if (normalized.includes('asteroid') || normalized.includes('destroy')) {
      return {
        title: 'Collect the Facts',
        description:
          'Destroy the page. Restore the universe. No actual systems harmed.',
        icon: 'sparkles',
        query: 'destroy this page',
      }
    }
    if (normalized.includes('agent') || normalized.includes('ai')) {
      return {
        title: 'Read the build log',
        description: 'Explore how a prompt becomes a cloud-powered workflow.',
        icon: 'sparkles',
        query: 'trace an ai agent',
      }
    }
    if (normalized.includes('project') || normalized.includes('build')) {
      return {
        title: 'Explore selected work',
        description: 'Go beyond repository names into real project stories.',
        icon: 'grid',
        query: 'explore projects',
      }
    }
    if (normalized.includes('career') || normalized.includes('experience')) {
      return {
        title: 'Query my career',
        description: 'A readable timeline with a terminal twist.',
        icon: 'terminal',
        query: 'career terminal',
      }
    }
    return {
      title: 'Search the interactive portfolio',
      description:
        'Use ⌘K to explore projects, experience, skills, and experiments.',
      icon: 'search',
      command: true,
    }
  }, [query])

  return (
    <>
      {suggestion && (
        <button
          type="button"
          className={styles.liveSuggestion}
          onClick={() => {
            if (suggestion.command) openPalette()
            else if (suggestion.query && onSuggestionClick) {
              onSuggestionClick(suggestion.query)
            }
          }}
        >
          <span className={styles.suggestionIcon}>
            <PlaygroundIcon name={suggestion.icon} size={18} />
          </span>
          <span>
            <strong>{suggestion.title}</strong>
            <small>{suggestion.description}</small>
          </span>
          <PlaygroundIcon name="arrow" size={16} />
        </button>
      )}
      <section
        className={styles.discovery}
        aria-label="Interactive portfolio discovery"
      >
        <div className={styles.discoveryHeader}>
          <div>
            <span className={styles.kicker}>MORE THAN SEARCH RESULTS</span>
            <h2>Choose your own rabbit hole.</h2>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
          >
            {expanded ? 'Keep it simple' : 'What can I explore?'}
            <PlaygroundIcon name={expanded ? 'close' : 'arrow'} size={14} />
          </button>
        </div>
        <div className={styles.discoveryGrid}>
          {discoveryItems.map((item) => (
            <PointerTilt key={item.title}>
              <Link
                href={item.href}
                className={styles.discoveryCard}
                key={item.title}
                style={
                  { '--discovery-accent': item.color } as React.CSSProperties
                }
              >
                <div className={styles.cardTop}>
                  <span className={styles.discoveryIcon}>
                    <PlaygroundIcon name={item.icon} size={20} />
                  </span>
                  <span className={styles.tag}>{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className={styles.cardFooter}>
                  <span>{item.footer}</span>
                  <PlaygroundIcon name="arrow" size={16} />
                </div>
              </Link>
            </PointerTilt>
          ))}
        </div>
        <div className={styles.interactiveFooter}>
          <button
            type="button"
            className={styles.commandHint}
            onClick={openPalette}
          >
            <span className={styles.commandIcon}>
              <PlaygroundIcon name="terminal" size={17} />
            </span>
            <span>
              <b>Prefer the command line?</b>
              <small>Search the whole portfolio with ⌘K</small>
            </span>
            <PlaygroundIcon name="arrow" size={16} />
          </button>
          <button
            type="button"
            className={styles.chaosHint}
            onClick={startAsteroid}
          >
            <span className={styles.chaosIcon} aria-hidden="true">
              ☄
            </span>
            <span>
              <b>Collect the Facts</b>
              <small>Play a 60-second run. Discover 16 real facts.</small>
            </span>
            <PlaygroundIcon name="arrow" size={16} />
          </button>
        </div>
        {expanded && (
          <div className={styles.expandedInfo}>
            <PlaygroundIcon name="sparkles" size={18} />
            <p>
              Every project, role, and experiment has an interactive story
              behind it. Use the cards above, try a search, or press{' '}
              <kbd>⌘K</kbd> / <kbd>Ctrl K</kbd> to explore by command. If motion
              is not your thing, your device’s reduced-motion preference is
              respected automatically.
            </p>
          </div>
        )}
      </section>
    </>
  )
}
