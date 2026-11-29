import Image from 'next/image'
import { useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import styles from './IdentityBadge.module.scss'

const links = [
  { label: 'GitHub', url: 'https://github.com/Sabyasachi-Seal' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
  },
  { label: 'AWS Builder', url: 'https://builder.aws.com/community/@seal' },
  { label: 'Medium', url: 'https://medium.com/@yoboy907' },
]

export const IdentityBadge: React.FC = () => {
  const [flipped, setFlipped] = useState(false)

  return (
    <PlaygroundLayout
      eyebrow="Playground / identity.exe"
      title="Verified human. Occasionally caffeinated."
      description="The facts on the front, a little personality on the back. Use the button or press Enter on the badge to flip it."
      current="badge"
    >
      <div className={styles.workspace}>
        <section
          className={styles.stage}
          aria-label="Interactive identity badge"
        >
          <div className={styles.stageGlow} aria-hidden="true" />
          <div className={styles.lanyard} aria-hidden="true">
            <span />
            <span />
          </div>
          <div
            className={`${styles.badgeWrap} ${flipped ? styles.flipped : ''}`}
          >
            <button
              type="button"
              className={styles.badge}
              onClick={() => setFlipped((value) => !value)}
              aria-pressed={flipped}
              aria-label={`Sabyasachi Seal identity badge. ${
                flipped ? 'Show front' : 'Show back'
              }`}
            >
              <span className={styles.front} aria-hidden={flipped}>
                <span className={styles.cardHeader}>
                  <span className={styles.brandMark}>SS</span>
                  <span>
                    <b>SEAL / ID</b>
                    <small>PERSONAL PORTFOLIO</small>
                  </span>
                  <span className={styles.statusDot} title="Available online" />
                </span>
                <span className={styles.photoWrap}>
                  <Image
                    src="/images/profile.jpg"
                    alt="Sabyasachi Seal"
                    width={180}
                    height={180}
                    priority
                    sizes="180px"
                  />
                  <span className={styles.photoLabel}>VERIFIED HUMAN</span>
                </span>
                <span className={styles.identityName}>Sabyasachi Seal</span>
                <span className={styles.identityRole}>GenAI & ML Engineer</span>
                <span className={styles.company}>
                  Tata Consultancy Services
                </span>
                <span className={styles.location}>
                  Kolkata, India · IST (UTC+5:30)
                </span>
                <span className={styles.cardFooter}>
                  <span className={styles.barcode} aria-hidden="true" />
                  <span>SS—2002</span>
                </span>
              </span>
              <span className={styles.back} aria-hidden={!flipped}>
                <span className={styles.backKicker}>THE OTHER SIDE</span>
                <span className={styles.backTitle}>
                  Builder. Community person.
                  <br />
                  Curious by default.
                </span>
                <span className={styles.interests}>
                  <span>Cloud architecture</span>
                  <span>Agentic AI</span>
                  <span>Developer communities</span>
                  <span>Music production</span>
                  <span>Travel & photography</span>
                  <span>Open source</span>
                </span>
                <span className={styles.quote}>
                  “I like my coffee cold and my code optimised.”
                </span>
                <span className={styles.signature}>Sabyasachi</span>
                <span className={styles.flipHint}>
                  There is no correct side. Flip again.
                </span>
              </span>
            </button>
          </div>
          <p className={styles.interactionHint}>
            <PlaygroundIcon name="sparkles" size={16} />
            {flipped
              ? 'A little less formal. A little more me.'
              : 'Go ahead. Flip the badge.'}
          </p>
        </section>

        <aside className={styles.details}>
          <div className={styles.detailHeader}>
            <span className={styles.kicker}>AT A GLANCE</span>
            <h2>More than a job title.</h2>
            <p>
              I build AI and cloud systems, share what I learn, and enjoy making
              technical things a little more human.
            </p>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Currently</dt>
              <dd>GenAI & ML Engineer at TCS</dd>
            </div>
            <div>
              <dt>Usually thinking about</dt>
              <dd>Agents, automation, and reliable cloud systems</dd>
            </div>
            <div>
              <dt>Communities</dt>
              <dd>AWS, Microsoft Learn, and Google developer programs</dd>
            </div>
            <div>
              <dt>Off the clock</dt>
              <dd>Travel, music, games, and a good story</dd>
            </div>
          </dl>
          <div className={styles.links}>
            {links.map((link) => (
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                key={link.label}
              >
                {link.label}
                <PlaygroundIcon name="external" size={13} />
              </a>
            ))}
          </div>
          <a
            href="mailto:iam.sabyasachi.seal@gmail.com"
            className={styles.contact}
          >
            Say hello
            <PlaygroundIcon name="arrow" size={17} />
          </a>
        </aside>
      </div>
    </PlaygroundLayout>
  )
}
