import { useExperience } from './ExperienceContext'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from './ExperienceDock.module.scss'

export const ExperienceDock: React.FC = () => {
  const {
    openPalette,
    startAsteroid,
    readingMode,
    toggleReadingMode,
    asteroidActive,
    notice,
  } = useExperience()

  if (asteroidActive) return null

  return (
    <>
      {notice && (
        <div className={styles.notice} role="status">
          {notice}
        </div>
      )}
      <div className={styles.dock} data-experience-dock>
        <button
          type="button"
          onClick={openPalette}
          className={styles.commandButton}
        >
          <PlaygroundIcon name="search" size={16} />
          <span>Explore</span>
          <kbd>⌘K</kbd>
        </button>
        <span className={styles.divider} />
        <button
          type="button"
          onClick={toggleReadingMode}
          aria-pressed={readingMode}
          className={styles.calmButton}
          title="Reduce decorative animation"
        >
          <PlaygroundIcon name="book" size={16} />
          <span>{readingMode ? 'Calm on' : 'Calm mode'}</span>
        </button>
        <button
          type="button"
          onClick={startAsteroid}
          className={styles.asteroidButton}
          title="Destroy this page. Nothing is permanently changed."
        >
          <span aria-hidden="true">☄</span>
          <span>Asteroid Mode</span>
        </button>
      </div>
    </>
  )
}
