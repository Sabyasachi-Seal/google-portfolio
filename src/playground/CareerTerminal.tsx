import { useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import styles from './CareerTerminal.module.scss'

interface Milestone {
  id: string
  date: string
  title: string
  branch: string
  lane: 'main' | 'backend' | 'community'
  summary: string
  role: string
  changes: Array<{ type: 'add' | 'context'; text: string }>
  stack: string[]
  evidence: { label: string; url: string }
}

const milestones: Milestone[] = [
  {
    id: 'tcs',
    date: 'NOV 2024 — PRESENT',
    title: 'Engineer systems that predict, reason, and recover.',
    branch: 'main',
    lane: 'main',
    summary: 'GenAI & ML Engineer · Tata Consultancy Services · Kolkata',
    role: 'From predictive pipelines to agentic remediation and repeatable cloud infrastructure.',
    changes: [
      {
        type: 'add',
        text: 'Forecast cell-tower failures with Vertex AI, Python, Pandas, and NumPy.',
      },
      {
        type: 'add',
        text: 'Reduce network incident MTTR by 40% in high-volume zones.',
      },
      {
        type: 'add',
        text: 'Build A* route optimization with live telemetry; 35% lower rerouting latency.',
      },
      {
        type: 'add',
        text: 'Lead an agentic remediation workflow using Microsoft Agent Framework and OpenAI.',
      },
      {
        type: 'context',
        text: 'Automate GCP with Terraform and GitLab CI/CD: repeatable environments in under five minutes.',
      },
    ],
    stack: ['Vertex AI', 'Python', 'BigQuery', 'FastAPI', 'Terraform'],
    evidence: {
      label: 'Public experience evidence',
      url: 'https://www.linkedin.com/in/sabyasachi-seal-4461711bb/',
    },
  },
  {
    id: 'webknot',
    date: 'NOV 2022 — OCT 2024',
    title: 'Turn AI experiments into useful workflows.',
    branch: 'feature/backend-ai',
    lane: 'backend',
    summary: 'Software Developer Intern · Webknot Technologies · Remote',
    role: 'Backend data workflows, AI-assisted products, and deployment automation.',
    changes: [
      {
        type: 'add',
        text: 'Build backend data workflows for an AI marketing agent in Python.',
      },
      {
        type: 'add',
        text: 'Work with AWS S3 and Elastic Beanstalk for application deployment.',
      },
      {
        type: 'add',
        text: 'Deliver an AI-powered HR screening agent and Jenkins CI/CD pipelines.',
      },
    ],
    stack: ['Python', 'AWS', 'Jenkins', 'Automation'],
    evidence: {
      label: 'Resume and public profile',
      url: 'https://resume.sabyasachiseal.com/',
    },
  },
  {
    id: 'community',
    date: '2022 — 2024',
    title: 'Learn in public. Build for the community.',
    branch: 'feature/community',
    lane: 'community',
    summary: 'Microsoft Learn Student Ambassadors · Developer communities',
    role: 'Community projects, mentoring, and technical learning beyond the job description.',
    changes: [
      {
        type: 'add',
        text: 'Reach the Gold Microsoft Learn Student Ambassador milestone.',
      },
      { type: 'add', text: 'Pass four Microsoft Azure certification exams.' },
      {
        type: 'add',
        text: 'Create a certificate generator used to support ambassador events.',
      },
      {
        type: 'context',
        text: 'Share cloud, AWS, and engineering knowledge through technical writing.',
      },
    ],
    stack: ['Azure', 'Community', 'Automation', 'Technical writing'],
    evidence: {
      label: 'Read the Microsoft feature',
      url: 'https://techcommunity.microsoft.com/blog/studentdeveloperblog/meet-a-recent-microsoft-learn-student-ambassador-graduate-sabyasachi-seal/4356112',
    },
  },
  {
    id: 'education',
    date: '2020 — 2024',
    title: 'Start with computer science. Stay curious.',
    branch: 'main',
    lane: 'main',
    summary: 'B.Tech, Computer Science · Techno Main Salt Lake · Kolkata',
    role: 'The foundation for the systems, cloud, and community work that followed.',
    changes: [
      { type: 'context', text: 'Study computer science and engineering.' },
      {
        type: 'add',
        text: 'Explore cloud, machine learning, programming, and developer communities.',
      },
      {
        type: 'add',
        text: 'Turn side projects into public tools and open-source experiments.',
      },
    ],
    stack: ['Computer Science', 'Projects', 'Developer communities'],
    evidence: {
      label: 'Microsoft’s graduation feature',
      url: 'https://techcommunity.microsoft.com/blog/studentdeveloperblog/meet-a-recent-microsoft-learn-student-ambassador-graduate-sabyasachi-seal/4356112',
    },
  },
]

export const CareerTerminal: React.FC = () => {
  const [selectedId, setSelectedId] = useState(milestones[0].id)

  return (
    <PlaygroundLayout
      eyebrow="Journey / engineering.log"
      title="My engineering story, in commits."
      description="Not a terminal you need to learn. A timeline of what changed, what I built, and the evidence behind each milestone."
      current="career"
      wide
    >
      <div className={styles.storyIntro}>
        <PlaygroundIcon name="terminal" size={21} />
        <p>
          Select a milestone to inspect the change. Commit styling is a
          storytelling device—not a claim that these are literal repository
          commits.
        </p>
      </div>
      <div className={styles.storyWorkspace}>
        <section className={styles.graph} aria-label="Engineering timeline">
          <div className={styles.graphHeader} aria-hidden="true">
            <span>GRAPH / career.log</span>
            <span>4 milestones</span>
          </div>
          <div className={styles.graphLegend} aria-hidden="true">
            <span className={styles.legendMain}>main</span>
            <span className={styles.legendBackend}>backend-ai</span>
            <span className={styles.legendCommunity}>community</span>
          </div>
          {milestones.map((milestone, index) => (
            <div className={styles.timelineEntry} key={milestone.id}>
              <div
                className={`${styles.branchRail} ${
                  styles[`lane-${milestone.lane}`]
                }`}
                aria-hidden="true"
              >
                {index < milestones.length - 1 && (
                  <span className={styles.branchLine} />
                )}
                {milestone.lane === 'backend' && (
                  <>
                    <span className={styles.mergeFromMain} />
                    <span className={styles.mergeToMain} />
                  </>
                )}
                {milestone.lane === 'community' && (
                  <span className={styles.mergeToMain} />
                )}
                <span className={styles.commitDot} />
              </div>
              <button
                type="button"
                onMouseEnter={() => setSelectedId(milestone.id)}
                onFocus={() => setSelectedId(milestone.id)}
                className={`${styles.commitCard} ${
                  selectedId === milestone.id ? styles.activeCommit : ''
                }`}
                onClick={() => setSelectedId(milestone.id)}
                aria-expanded={selectedId === milestone.id}
                aria-controls={`milestone-${milestone.id}`}
              >
                <span className={styles.commitMeta}>
                  {milestone.date} · {milestone.branch}
                </span>
                <span className={styles.commitRefs}>
                  <span className={styles.commitHash}>
                    #{milestone.id.slice(0, 7)}
                  </span>
                  <span className={styles.changeCount}>
                    +{milestone.changes.filter((change) => change.type === 'add').length} changes
                  </span>
                </span>
                <strong>{milestone.title}</strong>
                <span className={styles.commitSummary}>
                  {milestone.summary}
                </span>
                <span className={styles.inspect}>
                  Inspect change <PlaygroundIcon name="arrow" size={15} />
                </span>
              </button>
            </div>
          ))}
        </section>
        <MilestoneDetail
          milestone={
            milestones.find((item) => item.id === selectedId) ?? milestones[0]
          }
        />
      </div>
    </PlaygroundLayout>
  )
}

const MilestoneDetail: React.FC<{ milestone: Milestone }> = ({ milestone }) => (
  <section
    className={styles.diffPanel}
    id={`milestone-${milestone.id}`}
    aria-live="polite"
  >
    <div className={styles.diffHeader}>
      <span className={styles.diffDots} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>engineering/{milestone.id}.md</span>
      <span className={styles.diffBranch}>{milestone.branch}</span>
    </div>
    <div className={styles.diffBody}>
      <span className={styles.diffKicker}>CHANGE / {milestone.date}</span>
      <h2>{milestone.title}</h2>
      <p className={styles.diffRole}>{milestone.role}</p>
      <div className={styles.diffLines}>
        {milestone.changes.map((change) => (
          <div className={styles[`line-${change.type}`]} key={change.text}>
            <span aria-hidden="true">{change.type === 'add' ? '+' : ' '}</span>
            <p>{change.text}</p>
          </div>
        ))}
      </div>
      <div className={styles.diffStack}>
        {milestone.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <a
        href={milestone.evidence.url}
        target="_blank"
        rel="noreferrer"
        className={styles.evidenceLink}
      >
        {milestone.evidence.label} <PlaygroundIcon name="external" size={14} />
      </a>
    </div>
  </section>
)
