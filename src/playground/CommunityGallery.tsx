import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { galleryItems } from './content'
import styles from './CommunityGallery.module.scss'

export const CommunityGallery: React.FC = () => {
  const [selected, setSelected] = useState<
    (typeof galleryItems)[number] | null
  >(null)
  const [filter, setFilter] = useState('All')
  const closeRef = useRef<HTMLButtonElement>(null)
  const close = useCallback(() => setSelected(null), [])
  const filters = [
    'All',
    ...Array.from(new Set(galleryItems.map((item) => item.category))),
  ]
  const categories = [
    'All',
    'Community',
    'Travel',
    'AI & Agents',
    'Projects',
    'Skills',
  ]
  const visibleCategories = categories.filter((category) =>
    filters.includes(category)
  )
  const visibleItems = galleryItems.filter(
    (item) => filter === 'All' || item.category === filter
  )

  useEffect(() => {
    if (!selected) return
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previous?.focus()
    }
  }, [close, selected])

  return (
    <PlaygroundLayout
      eyebrow="Playground / the people & places folder"
      title="Life beyond localhost."
      description="A place for the community, travel, technical projects, and stories behind the work. Explore real moments from my public journey."
      current="community"
    >
      <div className={styles.introCard}>
        <div className={styles.introIcon}>
          <PlaygroundIcon name="image" size={28} />
        </div>
        <div>
          <h2>Not just a list of technologies.</h2>
          <p>
            A collection of real projects, community moments, and places that
            shaped the work. Select a card to read its story and source.
          </p>
        </div>
        <span className={styles.placeholderLabel}>PUBLIC ARCHIVE</span>
      </div>

      <div
        className={styles.filters}
        role="group"
        aria-label="Filter gallery by category"
      >
        {visibleCategories.map((item) => (
          <button
            type="button"
            key={item}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={filter === item ? styles.activeFilter : undefined}
          >
            {item}
          </button>
        ))}
      </div>

      <div className={styles.gallery}>
        {visibleItems.map((item, index) => (
          <button
            type="button"
            className={`${styles.galleryCard} ${
              index % 3 === 0 ? styles.tallCard : ''
            }`}
            style={{ '--gallery-accent': item.color } as React.CSSProperties}
            onClick={() => setSelected(item)}
            key={item.id}
            aria-label={`Read the story: ${item.title}`}
          >
            <span className={styles.illustration}>
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  fill
                  sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 30vw"
                />
              ) : (
                <span className={styles.orbit} aria-hidden="true" />
              )}
              {!item.image && <PlaygroundIcon name={item.icon} size={65} />}
              <span className={styles.category}>{item.category}</span>
              <span className={styles.placeholder}>
                {item.image ? 'PUBLIC ARCHIVE' : 'PROJECT STORY'} /{' '}
                {String(index + 1).padStart(2, '0')}
              </span>
            </span>
            <span className={styles.caption}>
              <span>
                <strong>{item.title}</strong>
                <small>{item.meta ?? 'Read the story and source'}</small>
              </span>
              <PlaygroundIcon name="arrow" size={18} />
            </span>
          </button>
        ))}
      </div>

      <div className={styles.memoryNote}>
        <PlaygroundIcon name="sparkles" size={18} />
        <p>
          The best portfolios don’t just say what you know. They show what you
          care about.
        </p>
      </div>

      {selected && (
        <div
          className={styles.lightbox}
          role="presentation"
          onMouseDown={(event) =>
            event.target === event.currentTarget && close()
          }
        >
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-title"
            aria-describedby="gallery-description"
          >
            <button
              type="button"
              ref={closeRef}
              className={styles.close}
              onClick={close}
              aria-label="Close gallery preview"
            >
              <PlaygroundIcon name="close" size={22} />
            </button>
            <div className={styles.dialogMain}>
              {selected.image && (
                <div className={styles.dialogImage}>
                  <Image
                    src={selected.image}
                    alt={selected.imageAlt ?? selected.title}
                    fill
                    sizes="(max-width: 700px) 95vw, 60vw"
                  />
                </div>
              )}
              <div className={styles.dialogText}>
                <span className={styles.dialogKicker}>{selected.meta}</span>
                <h2 id="gallery-title">{selected.title}</h2>
                <p id="gallery-description">{selected.caption}</p>
                <a
                  href={selected.sourceUrl}
                  target={
                    selected.sourceUrl.startsWith('http') ? '_blank' : undefined
                  }
                  rel={
                    selected.sourceUrl.startsWith('http')
                      ? 'noreferrer'
                      : undefined
                  }
                >
                  {selected.sourceLabel}
                  <PlaygroundIcon name="external" size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </PlaygroundLayout>
  )
}
