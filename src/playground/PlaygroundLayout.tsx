import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { PlaygroundIcon } from './Icons'
import { playgroundFeatures } from './data'
import styles from './PlaygroundLayout.module.scss'

interface PlaygroundLayoutProps {
  eyebrow: string
  title: string
  description: string
  children: React.ReactNode
  current?: string
  wide?: boolean
}

export const PlaygroundLayout: React.FC<PlaygroundLayoutProps> = ({
  eyebrow,
  title,
  description,
  children,
  current,
  wide = false,
}) => {
  const navigationRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const active = navigationRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]'
    )
    const nav = navigationRef.current
    if (active && nav)
      nav.scrollLeft =
        active.getBoundingClientRect().left +
        nav.scrollLeft -
        nav.getBoundingClientRect().left -
        (nav.clientWidth - active.offsetWidth) / 2
  }, [current])

  return (
    <main className={`${styles.page} ${wide ? styles.widePage : ''}`}>
      <header className={styles.header}>
        <div>
          <Link href="/playground" className={styles.eyebrow}>
            <span className={styles.eyebrowIcon}>
              <PlaygroundIcon name="sparkles" size={16} />
            </span>
            {eyebrow}
          </Link>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <Link href="/" className={styles.backLink}>
          <PlaygroundIcon name="back" size={17} />
          Back to search
        </Link>
      </header>

      <nav
        className={styles.featureNav}
        aria-label="Playground experiences"
        ref={navigationRef}
      >
        {playgroundFeatures.map((feature) => (
          <Link
            href={feature.url}
            key={feature.id}
            className={
              current === feature.id ? styles.activeFeature : undefined
            }
            aria-current={current === feature.id ? 'page' : undefined}
          >
            <span style={{ color: feature.accent }}>
              <PlaygroundIcon name={feature.icon} size={17} />
            </span>
            {feature.title}
          </Link>
        ))}
      </nav>

      {children}
    </main>
  )
}
