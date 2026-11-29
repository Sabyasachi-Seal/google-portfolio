import Link from 'next/link'
import { useEffect, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { useExperience } from 'src/experience/ExperienceContext'
import styles from './Surprises.module.scss'

const facts = [
  'I like my coffee cold and my code optimised.',
  'The best debugging tool is sometimes a walk away from the screen.',
  'A good side project teaches you something a tutorial cannot.',
  'There is always one more small improvement. Ship it anyway.',
  'Every production incident has a story. The useful ones become a postmortem.',
]

const sequence = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]

export const Surprises: React.FC = () => {
  const { startAsteroid } = useExperience()
  const [showSecret, setShowSecret] = useState(false)
  const [konami, setKonami] = useState(false)
  const [fact, setFact] = useState(facts[0])
  const [showDino, setShowDino] = useState(false)

  useEffect(() => {
    let position = 0
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (target?.matches('input, textarea, [contenteditable="true"]')) return
      if (event.key === sequence[position]) {
        position += 1
        if (position === sequence.length) {
          setKonami(true)
          setShowSecret(true)
          position = 0
        }
      } else {
        position = event.key === sequence[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const reveal = () => setShowSecret(true)

  return (
    <PlaygroundLayout
      eyebrow="Playground / probably-not-a-secret"
      title={
        konami
          ? 'Achievement unlocked: curious human.'
          : 'You found the fun folder.'
      }
      description="Some small reasons to click around, press a key, or take a break from reading about infrastructure."
      current="surprises"
    >
      <div className={styles.grid}>
        <section className={styles.secretCard}>
          <span className={styles.kicker}>A VERY SERIOUS SECRET</span>
          <h2>
            {showSecret ? 'Okay, you earned it.' : 'Do not press this button.'}
          </h2>
          <p>
            {showSecret
              ? 'Curiosity is a useful engineering skill. Also, you now know where the dinosaur lives.'
              : 'This button has no important purpose whatsoever. Probably best to leave it alone.'}
          </p>
          {showSecret ? (
            <button
              type="button"
              className={styles.dinoButton}
              onClick={() => setShowDino(true)}
            >
              <PlaygroundIcon name="game" size={20} /> Meet the dinosaur{' '}
              <PlaygroundIcon name="arrow" size={17} />
            </button>
          ) : (
            <button
              type="button"
              className={styles.secretButton}
              onClick={reveal}
            >
              Definitely do not click
            </button>
          )}
          {konami && (
            <span className={styles.unlocked}>
              <PlaygroundIcon name="sparkles" size={15} /> Konami code accepted.
              Excellent work.
            </span>
          )}
        </section>

        <section className={styles.factCard}>
          <span className={styles.kicker}>RANDOM BRANCH OF THOUGHT</span>
          <PlaygroundIcon name="coffee" size={35} />
          <blockquote>{fact}</blockquote>
          <button
            type="button"
            onClick={() =>
              setFact(facts[(facts.indexOf(fact) + 1) % facts.length])
            }
          >
            Another thought <PlaygroundIcon name="reset" size={14} />
          </button>
        </section>

        <section className={styles.queryCard}>
          <span className={styles.kicker}>SEARCH EASTER EGGS</span>
          <h2>Try asking the portfolio…</h2>
          <div className={styles.queryLinks}>
            <Link href="/?q=surprise+me">
              <span>surprise me</span>
              <PlaygroundIcon name="arrow" size={15} />
            </Link>
            <Link href="/?q=sudo+make+me+a+sandwich">
              <span>sudo make me a sandwich</span>
              <PlaygroundIcon name="arrow" size={15} />
            </Link>
            <Link href="/?q=dino">
              <span>dino</span>
              <PlaygroundIcon name="arrow" size={15} />
            </Link>
            <Link href="/?q=do+a+barrel+roll">
              <span>do a barrel roll</span>
              <PlaygroundIcon name="arrow" size={15} />
            </Link>
            <button type="button" onClick={startAsteroid}>
              <span>destroy this page</span>
              <PlaygroundIcon name="arrow" size={15} />
            </button>
          </div>
        </section>

        <section className={styles.konamiCard}>
          <span className={styles.kicker}>FOR KEYBOARD EXPLORERS</span>
          <h2>A little cheat code.</h2>
          <p>
            Click anywhere outside an input, then try this on your keyboard.
          </p>
          <div
            className={styles.keys}
            aria-label="Up, up, down, down, left, right, left, right, B, A"
          >
            <kbd>↑</kbd>
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            <kbd>↓</kbd>
            <kbd>←</kbd>
            <kbd>→</kbd>
            <kbd>←</kbd>
            <kbd>→</kbd>
            <kbd>B</kbd>
            <kbd>A</kbd>
          </div>
          <span className={styles.hint}>
            It is an old trick, but a good one.
          </span>
        </section>
      </div>

      {showDino && (
        <section className={styles.dinoSection} aria-labelledby="dino-title">
          <div className={styles.dinoHeader}>
            <div>
              <span className={styles.kicker}>OFFLINE? NOT ENTIRELY.</span>
              <h2 id="dino-title">A familiar little dinosaur.</h2>
              <p>
                This is my existing Chrome Dino project, embedded here as a
                small reward for exploring. Press Space to start.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowDino(false)}
              aria-label="Close dinosaur game"
            >
              <PlaygroundIcon name="close" size={20} />
            </button>
          </div>
          <div className={styles.gameFrame}>
            <iframe
              src="https://sabyasachi-seal.github.io/ChromeDinoGame/"
              title="Sabyasachi Seal's Chrome Dino game"
              loading="lazy"
              allow="gamepad"
            />
          </div>
          <a
            href="https://sabyasachi-seal.github.io/ChromeDinoGame/"
            target="_blank"
            rel="noreferrer"
            className={styles.fullscreenLink}
          >
            Open the game in a new tab{' '}
            <PlaygroundIcon name="external" size={13} />
          </a>
        </section>
      )}
    </PlaygroundLayout>
  )
}
