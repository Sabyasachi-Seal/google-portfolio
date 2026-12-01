import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { useExperience } from './ExperienceContext'
import { primaryNavigationRoutes } from 'constants/navigation'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from './CommandPalette.module.scss'

interface Command {
  id: string
  title: string
  description: string
  group: string
  icon: string
  href?: string
  action?: 'asteroid' | 'surprise'
}

const navigationCommands: Command[] = primaryNavigationRoutes.map((item) => ({
  id: item.id,
  title: item.title,
  description: item.description,
  group: 'Explore',
  icon: item.iconName,
  href: item.route,
}))

const commands: Command[] = [
  ...navigationCommands,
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
    title: 'Play Collect the Facts',
    description: 'Recover 16 real profile facts in a 60-second game',
    group: 'Experiments',
    icon: 'game',
    action: 'asteroid',
  },
]

export const CommandPalette: React.FC = () => {
  const { paletteOpen, closePalette, startAsteroid } = useExperience()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase()
    return commands.filter(
      (command) =>
        !text ||
        `${command.id} ${command.title} ${command.description} ${command.group}`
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

  const execute = (command: Command) => {
    closePalette()
    if (command.action === 'asteroid') startAsteroid()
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
            <span className={styles.closeIcon} aria-hidden="true">
              ×
            </span>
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
                  <strong>{command.title}</strong>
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
