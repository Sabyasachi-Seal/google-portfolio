import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { useExperience } from './ExperienceContext'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from './CommandPalette.module.scss'

interface Command {
  id: string
  title: string
  description: string
  group: string
  icon: string
  href?: string
  action?: 'asteroid' | 'reading' | 'home' | 'theme' | 'surprise'
}

const commands: Command[] = [
  {
    id: 'about',
    title: 'Who is Sabyasachi?',
    description: 'Role, interests, communities and public profiles',
    group: 'Explore',
    icon: 'badge',
    href: '/playground/badge',
  },
  {
    id: 'projects',
    title: 'Explore selected work',
    description: 'AI, cloud, automation and web projects',
    group: 'Explore',
    icon: 'grid',
    href: '/playground/projects',
  },
  {
    id: 'career',
    title: 'Trace my journey',
    description: 'Experience, education and developer communities',
    group: 'Explore',
    icon: 'terminal',
    href: '/playground/career',
  },
  {
    id: 'agent',
    title: 'Open Agent Lab',
    description: 'Trace prompts through agents, tools and cloud services',
    group: 'Explore',
    icon: 'sparkles',
    href: '/playground/agent-lab',
  },
  {
    id: 'skills',
    title: 'Explore my technology stack',
    description: 'Languages, frameworks, tools and experience charts',
    group: 'Explore',
    icon: 'grid',
    href: '/skills',
  },
  {
    id: 'writing',
    title: 'Read technical writing',
    description: 'Articles about AI, AWS, DevOps and cloud',
    group: 'Explore',
    icon: 'book',
    href: '/blogs',
  },
  {
    id: 'community',
    title: 'Beyond localhost',
    description: 'Community, travel, music and life beyond code',
    group: 'Explore',
    icon: 'image',
    href: '/playground/community',
  },
  {
    id: 'contact',
    title: 'Start a conversation',
    description: 'Email Sabyasachi about technology or collaboration',
    group: 'Actions',
    icon: 'arrow',
    href: 'mailto:iam.sabyasachi.seal@gmail.com',
  },
  {
    id: 'asteroid',
    title: 'Destroy this page',
    description:
      'Asteroid Mode · temporary visual chaos, completely reversible',
    group: 'Experiments',
    icon: 'sparkles',
    action: 'asteroid',
  },
  {
    id: 'reading',
    title: 'Toggle calm mode',
    description: 'Reduce decorative movement across the portfolio',
    group: 'Actions',
    icon: 'book',
    action: 'reading',
  },
  {
    id: 'surprise',
    title: 'Find the hidden surprises',
    description: 'Konami code, playful queries and a familiar dinosaur',
    group: 'Experiments',
    icon: 'game',
    href: '/playground/surprises',
  },
  {
    id: 'home',
    title: 'Return to Sabyasachi Search',
    description: 'Back to the interactive homepage',
    group: 'Actions',
    icon: 'back',
    href: '/',
  },
]

export const CommandPalette: React.FC = () => {
  const {
    paletteOpen,
    closePalette,
    startAsteroid,
    toggleReadingMode,
    readingMode,
  } = useExperience()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase()
    return commands.filter(
      (command) =>
        !text ||
        `${command.title} ${command.description} ${command.group}`
          .toLowerCase()
          .includes(text)
    )
  }, [query])

  useEffect(() => {
    if (paletteOpen) {
      setQuery('')
      setActiveIndex(0)
      const timeout = window.setTimeout(() => inputRef.current?.focus(), 40)
      return () => window.clearTimeout(timeout)
    }
  }, [paletteOpen])

  useEffect(() => setActiveIndex(0), [query])

  useEffect(() => {
    if (!paletteOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [paletteOpen])

  const execute = (command: Command) => {
    closePalette()
    if (command.action === 'asteroid') startAsteroid()
    else if (command.action === 'reading') toggleReadingMode()
    else if (command.href) {
      if (command.href.startsWith('mailto:'))
        window.location.href = command.href
      else void router.push(command.href)
    }
  }

  if (!paletteOpen) return null

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) =>
        event.target === event.currentTarget && closePalette()
      }
    >
      <div
        className={styles.palette}
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio command palette"
      >
        <div className={styles.inputRow}>
          <PlaygroundIcon name="search" size={22} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActiveIndex((index) =>
                  Math.min(index + 1, filtered.length - 1)
                )
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActiveIndex((index) => Math.max(index - 1, 0))
              } else if (event.key === 'Enter' && filtered[activeIndex]) {
                event.preventDefault()
                execute(filtered[activeIndex])
              } else if (event.key === 'Tab') {
                event.preventDefault()
                inputRef.current?.focus()
              }
            }}
            placeholder="Search projects, experience, or a little chaos…"
            aria-label="Search portfolio commands"
            aria-activedescendant={
              filtered[activeIndex]
                ? `command-${filtered[activeIndex].id}`
                : undefined
            }
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
          >
            <kbd>esc</kbd>
          </button>
        </div>
        <div
          className={styles.results}
          role="listbox"
          aria-label="Portfolio commands"
        >
          {filtered.length ? (
            filtered.map((command, index) => (
              <button
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                id={`command-${command.id}`}
                key={command.id}
                className={
                  index === activeIndex ? styles.activeResult : undefined
                }
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => execute(command)}
              >
                <span className={styles.resultIcon}>
                  <PlaygroundIcon name={command.icon} size={21} />
                </span>
                <span className={styles.resultText}>
                  <strong>
                    {command.id === 'reading' && readingMode
                      ? 'Turn off calm mode'
                      : command.title}
                  </strong>
                  <span>{command.description}</span>
                </span>
                <span className={styles.resultGroup}>{command.group}</span>
                <PlaygroundIcon name="arrow" size={16} />
              </button>
            ))
          ) : (
            <div className={styles.empty}>
              <PlaygroundIcon name="search" size={27} />
              <p>No command found. Try “projects”, “career”, or “destroy”.</p>
            </div>
          )}
        </div>
        <div className={styles.footer}>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> Navigate <kbd>↵</kbd> Open
          </span>
          <span>⌘ K anywhere · Everything is still just a search away</span>
        </div>
      </div>
    </div>
  )
}
