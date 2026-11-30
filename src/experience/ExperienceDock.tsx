import { useExperience } from './ExperienceContext'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from './ExperienceDock.module.scss'

export const ExperienceDock: React.FC = () => {
  const { openPalette, startAsteroid, asteroidActive, notice } = useExperience()

  if (asteroidActive) return null

  return (
    <>
      {notice && (
        <div className={styles.notice} role="status">
          {notice}
        </div>
      )}
      <nav
        className={styles.dock}
        data-experience-dock
        aria-label="Interactive tools"
      >
        <button
          type="button"
          onClick={openPalette}
          className={styles.commandButton}
        >
          <PlaygroundIcon name="search" size={16} />
          <span>Explore</span>
          <kbd>⌘K</kbd>
        </button>
        <span className={styles.divider} aria-hidden="true" />
        <button
          type="button"
          onClick={startAsteroid}
          className={styles.asteroidButton}
          title="Collect the Facts: recover profile facts in 60 seconds"
          aria-label="Play Collect the Facts"
        >
          <PlaygroundIcon name="game" size={18} />
          <span>Collect the Facts</span>
        </button>
      </nav>
    </>
  )
}
