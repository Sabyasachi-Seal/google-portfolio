import Link from 'next/link'
import { PlaygroundIcon } from './Icons'
import { PointerTilt } from 'src/experience/PointerTilt'
import { useExperience } from 'src/experience/ExperienceContext'
import { playgroundFeatures } from './data'
import { PlaygroundLayout } from './PlaygroundLayout'
import styles from './Launcher.module.scss'

export const Launcher: React.FC = () => {
  const { startAsteroid } = useExperience()
  return (
    <PlaygroundLayout
      eyebrow="Sabyasachi's search playground"
      title="A few things you can’t find in a résumé."
      description="Six small experiments in engineering, community, and curiosity. Pick a result and make it do something."
    >
      <div className={styles.intro}>
        <span className={styles.searchIcon}>
          <PlaygroundIcon name="search" size={17} />
        </span>
        <span>playground:*</span>
        <span className={styles.resultCount}>
          6 interactive results · including Collect the Facts
        </span>
      </div>
      <div className={styles.grid}>
        {playgroundFeatures.map((feature, index) => (
          <PointerTilt key={feature.id}>
            <Link
              href={feature.url}
              className={styles.card}
              key={feature.id}
              style={{ '--accent': feature.accent } as React.CSSProperties}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon}>
                  <PlaygroundIcon name={feature.icon} size={25} />
                </span>
                <span className={styles.number}>0{index + 1}</span>
              </div>
              <span className={styles.label}>{feature.label}</span>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
              <div className={styles.cardFooter}>
                <span>{feature.hint}</span>
                <span className={styles.arrow}>
                  <PlaygroundIcon name="arrow" size={19} />
                </span>
              </div>
            </Link>
          </PointerTilt>
        ))}
        <button
          type="button"
          className={`${styles.card} ${styles.gameCard}`}
          onClick={startAsteroid}
          style={{ '--accent': '#f9ab00' } as React.CSSProperties}
        >
          <div className={styles.cardTop}>
            <span className={styles.icon}>
              <PlaygroundIcon name="game" size={25} />
            </span>
            <span className={styles.number}>07</span>
          </div>
          <span className={styles.label}>PLAYABLE · 60 SECONDS</span>
          <h2>Collect the Facts</h2>
          <p>
            Recover incoming profile facts, build a streak, and unlock sixteen
            real stories before they reach the core.
          </p>
          <div className={styles.cardFooter}>
            <span>Mouse, touch, and keyboard controls</span>
            <span className={styles.arrow}>
              <PlaygroundIcon name="play" size={19} />
            </span>
          </div>
        </button>
      </div>
      <p className={styles.note}>
        Built to be explored with a mouse, a keyboard, or a little spare time.
        Motion respects your device preferences.
      </p>
    </PlaygroundLayout>
  )
}
