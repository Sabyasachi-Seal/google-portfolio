import Image from 'next/image'
import Link from 'next/link'
import { PlaygroundIcon } from 'src/playground/Icons'
import styles from './RecruiterSnapshot.module.scss'

const outcomes = [
  {
    value: '40%',
    label: 'lower network incident MTTR',
    detail: 'Predictive maintenance in high-volume zones',
  },
  {
    value: '<5 min',
    label: 'repeatable cloud environments',
    detail: 'Terraform and GitLab CI/CD automation',
  },
  {
    value: '$95K+',
    label: 'annual operational savings',
    detail: 'Custom FastAPI services on Cloud Run',
  },
]

export const RecruiterSnapshot: React.FC = () => (
  <section className={styles.panel} aria-labelledby="recruiter-snapshot-title">
    <div className={styles.identity}>
      <div className={styles.portrait}>
        <Image
          src="/images/profile.jpg"
          alt="Sabyasachi Seal"
          width={112}
          height={112}
          sizes="72px"
        />
        <span aria-hidden="true" />
      </div>
      <div>
        <span className={styles.eyebrow}>ENGINEERING PROFILE / 2026</span>
        <h2 id="recruiter-snapshot-title">Sabyasachi Seal</h2>
        <p>GenAI & ML Engineer · Tata Consultancy Services</p>
        <span className={styles.location}>Kolkata, India · IST (UTC+5:30)</span>
      </div>
      <span className={styles.specialty}>AI systems · Cloud · Automation</span>
    </div>

    <div
      className={styles.outcomes}
      aria-label="Documented engineering outcomes"
    >
      {outcomes.map((outcome) => (
        <div className={styles.outcome} key={outcome.value}>
          <strong>{outcome.value}</strong>
          <span>{outcome.label}</span>
          <small>{outcome.detail}</small>
        </div>
      ))}
    </div>

    <div className={styles.evidence}>
      <div className={styles.focus}>
        <span className={styles.label}>CURRENT FOCUS</span>
        <p>
          Agentic remediation, natural-language data-quality analysis, and
          predictive network operations using Python, Vertex AI, BigQuery,
          FastAPI, and Google Cloud.
        </p>
      </div>
      <div className={styles.community}>
        <PlaygroundIcon name="people" size={19} />
        <span>
          <strong>Gold Microsoft Learn Student Ambassador</strong>
          <small>Featured by Microsoft · Four Azure exams passed</small>
        </span>
        <a
          href="https://techcommunity.microsoft.com/blog/studentdeveloperblog/meet-a-recent-microsoft-learn-student-ambassador-graduate-sabyasachi-seal/4356112"
          target="_blank"
          rel="noreferrer"
          aria-label="Read Microsoft’s feature about Sabyasachi Seal"
        >
          <PlaygroundIcon name="external" size={16} />
        </a>
      </div>
      <div className={styles.actions}>
        <a
          href="https://resume.sabyasachiseal.com/"
          target="_blank"
          rel="noreferrer"
          className={styles.primaryAction}
        >
          View résumé <PlaygroundIcon name="external" size={14} />
        </a>
        <Link href="/playground/career" className={styles.secondaryAction}>
          Explore experience <PlaygroundIcon name="arrow" size={14} />
        </Link>
        <a
          href="https://www.linkedin.com/in/sabyasachi-seal-4461711bb/"
          target="_blank"
          rel="noreferrer"
          className={styles.sourceLink}
        >
          Evidence on LinkedIn <PlaygroundIcon name="external" size={12} />
        </a>
      </div>
    </div>
  </section>
)
