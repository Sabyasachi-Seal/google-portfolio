import Link from 'next/link'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from 'src/styles/NotFound.module.scss'

const NotFound: React.FC = () => (
  <main className={styles.page}>
    <p className={styles.kicker}>404 / RESULT NOT FOUND</p>
    <h1>This result wandered off the page.</h1>
    <p className={styles.description}>
      Try the portfolio overview, explore the engineering work, or open the
      interactive playground instead.
    </p>
    <nav className={styles.links} aria-label="Recover from page not found">
      <Link href="/">
        Return to overview <PlaygroundIcon name="arrow" size={15} />
      </Link>
      <Link href="/playground/projects">
        Explore projects <PlaygroundIcon name="arrow" size={15} />
      </Link>
      <Link href="/playground">
        Open playground <PlaygroundIcon name="arrow" size={15} />
      </Link>
    </nav>
  </main>
)

export default NotFound
