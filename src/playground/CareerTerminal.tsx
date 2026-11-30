import { useEffect, useLayoutEffect, useRef, useState } from 'react'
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
  const [playing, setPlaying] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [positions, setPositions] = useState<
    Record<string, { x: number; y: number }>
  >({})
  const [graphSize, setGraphSize] = useState({ width: 1, height: 1 })
  const [reducedMotion, setReducedMotion] = useState(false)
  const graphRef = useRef<HTMLElement>(null)
  const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const currentIndex = milestones.findIndex((item) => item.id === selectedId)
  const selected = milestones[currentIndex] ?? milestones[0]
  const progress = ((currentIndex + 1) / milestones.length) * 100

  const choose = (index: number, reveal = false) => {
    const bounded = Math.max(0, Math.min(index, milestones.length - 1))
    setSelectedId(milestones[bounded].id)
    setPlaying(false)
    if (reveal) {
      setExpanded(true)
      setPlaying(false)
    }
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!playing || reducedMotion) return
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const index = milestones.findIndex((item) => item.id === current)
        if (index === milestones.length - 1) {
          setPlaying(false)
          return current
        }
        return milestones[index + 1].id
      })
    }, 3600)
    return () => window.clearInterval(timer)
  }, [playing, reducedMotion])

  useLayoutEffect(() => {
    const measure = () => {
      const graph = graphRef.current
      if (!graph) return
      const rect = graph.getBoundingClientRect()
      setGraphSize({ width: rect.width, height: rect.height })
      const next: Record<string, { x: number; y: number }> = {}
      milestones.forEach((milestone) => {
        const node = nodeRefs.current[milestone.id]
        if (!node) return
        const box = node.getBoundingClientRect()
        next[milestone.id] = {
          x: box.left - rect.left + (milestone.lane === 'main' ? 13.5 : 34.5),
          y: box.top - rect.top + 28.5,
        }
      })
      setPositions(next)
    }
    const observer = new ResizeObserver(measure)
    if (graphRef.current) observer.observe(graphRef.current)
    document.fonts?.ready.then(measure).catch(() => undefined)
    measure()
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    let previousY = window.scrollY
    let ignoreUntil = 0
    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - previousY
      previousY = currentY
      if (Math.abs(delta) < 4) return
      // Browser-driven focus scrolling is not a journey gesture.
      const active = document.activeElement as HTMLElement | null
      if (
        active?.matches(
          '[class*="commitCard"], .journeyControls button, button'
        )
      ) {
        ignoreUntil = performance.now() + 800
        return
      }
      if (performance.now() < ignoreUntil || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const graph = graphRef.current
        if (!graph) return
        const bounds = graph.getBoundingClientRect()
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return
        const target =
          window.innerWidth > 900
            ? window.innerHeight * 0.45
            : window.innerHeight * 0.65
        let closest = 0
        let distance = Infinity
        milestones.forEach((milestone, index) => {
          const node = nodeRefs.current[milestone.id]
          if (!node) return
          const nextDistance = Math.abs(
            node.getBoundingClientRect().top + 28 - target
          )
          if (nextDistance < distance) {
            distance = nextDistance
            closest = index
          }
        })
        setSelectedId(milestones[closest].id)
        setPlaying(false)
        setExpanded(false)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const points = milestones
    .map((milestone) => positions[milestone.id])
    .filter(Boolean)
  const mainPoints = points.map((point) => `${point.x},${point.y}`).join(' ')
  const pathBetween = (
    from: { x: number; y: number },
    to: { x: number; y: number }
  ) => {
    const middle = (from.y + to.y) / 2
    return `M ${from.x} ${from.y} C ${from.x} ${middle}, ${to.x} ${middle}, ${to.x} ${to.y}`
  }

  return (
    <PlaygroundLayout
      eyebrow="Journey / engineering.log"
      title="My engineering story, in commits."
      description="Travel through the changes, open a commit, and follow the branches behind my engineering work."
      current="career"
      wide
    >
      <div className={styles.storyIntro}>
        <PlaygroundIcon name="terminal" size={21} />
        <p>
          An interactive, illustrative history—not a feed of real GitHub
          commits. Scroll the timeline, use the playback controls, or open a
          commit directly.
        </p>
      </div>
      <section
        className={styles.journeyControls}
        aria-label="Journey playback controls"
      >
        <button
          type="button"
          className={styles.playButton}
          onClick={() => {
            if (currentIndex === milestones.length - 1) choose(0)
            setExpanded(false)
            setPlaying((value) => !value)
          }}
          aria-pressed={playing}
          disabled={reducedMotion}
          title={
            reducedMotion
              ? 'Automatic playback is off for reduced motion. Use Previous and Next.'
              : undefined
          }
        >
          <PlaygroundIcon name={playing ? 'pause' : 'play'} size={15} />
          {playing ? 'Pause journey' : 'Play journey'}
        </button>
        <button
          type="button"
          onClick={() => choose(currentIndex - 1)}
          disabled={currentIndex === 0}
        >
          <PlaygroundIcon name="back" size={14} /> Previous
        </button>
        <button
          type="button"
          onClick={() => choose(currentIndex + 1)}
          disabled={currentIndex === milestones.length - 1}
        >
          Next <PlaygroundIcon name="arrow" size={14} />
        </button>
        <div className={styles.progressTrack} aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <output aria-live="polite">
          {String(currentIndex + 1).padStart(2, '0')} /{' '}
          {String(milestones.length).padStart(2, '0')}
        </output>
      </section>
      <div
        className={`${styles.storyWorkspace} ${
          expanded ? styles.inspecting : ''
        }`}
      >
        <section
          className={styles.graph}
          aria-label="Interactive engineering timeline"
          ref={graphRef}
        >
          <div className={styles.graphHeader}>
            <span>GRAPH / career.log</span>
            <span>{playing ? 'REPLAYING HISTORY' : 'SCROLL TO TRAVEL'}</span>
          </div>
          <div className={styles.graphLegend} aria-hidden="true">
            <span className={styles.legendMain}>main</span>
            <span className={styles.legendBackend}>backend-ai</span>
            <span className={styles.legendCommunity}>community</span>
          </div>
          {points.length === milestones.length && (
            <svg
              className={styles.branchGraph}
              viewBox={`0 0 ${graphSize.width} ${graphSize.height}`}
              aria-hidden="true"
            >
              <polyline points={mainPoints} className={styles.mainTrack} />
              <polyline
                points={points
                  .slice(0, currentIndex + 1)
                  .map((point) => `${point.x},${point.y}`)
                  .join(' ')}
                className={styles.progressRoute}
              />
              {currentIndex > 0 && (
                <circle r="6" className={styles.traveler}>
                  <animateMotion
                    dur="0.5s"
                    path={pathBetween(
                      points[currentIndex - 1],
                      points[currentIndex]
                    )}
                    fill="freeze"
                  />
                </circle>
              )}
              {milestones.slice(0, -1).map((milestone, index) => {
                const next = milestones[index + 1]
                return (
                  <path
                    key={next.id}
                    d={pathBetween(points[index], points[index + 1])}
                    className={styles[`track-${next.lane}`]}
                  />
                )
              })}
              {milestones.map((milestone, index) => {
                const point = points[index]
                const active = index <= currentIndex
                return (
                  <circle
                    key={`marker-${milestone.id}`}
                    cx={point.x}
                    cy={point.y}
                    r={index === currentIndex ? 8 : 5}
                    className={`${styles.graphMarker} ${
                      active ? styles.activeMarker : ''
                    } ${styles[`marker-${milestone.lane}`]}`}
                  />
                )
              })}
            </svg>
          )}
          {milestones.map((milestone, index) => {
            const active = selected.id === milestone.id
            return (
              <div
                className={`${styles.timelineEntry} ${
                  index <= currentIndex ? styles.reached : ''
                }`}
                key={milestone.id}
                ref={(node) => {
                  nodeRefs.current[milestone.id] = node
                }}
              >
                <div
                  className={`${styles.branchRail} ${
                    styles[`lane-${milestone.lane}`]
                  }`}
                  aria-hidden="true"
                ></div>
                <button
                  type="button"
                  className={`${styles.commitCard} ${
                    active ? styles.activeCommit : ''
                  }`}
                  onClick={() => choose(index, true)}
                  onFocus={() => {
                    setPlaying(false)
                    setSelectedId(milestone.id)
                  }}
                  aria-expanded={active && expanded}
                  aria-controls={`milestone-${milestone.id}`}
                >
                  <span className={styles.commitMeta}>
                    {milestone.date} · {milestone.branch}
                  </span>
                  <strong>{milestone.title}</strong>
                  <span className={styles.commitSummary}>
                    {milestone.summary}
                  </span>
                  <span className={styles.inspect}>
                    {active && expanded ? 'Close change' : 'Open change'}
                    <PlaygroundIcon
                      name={active && expanded ? 'close' : 'arrow'}
                      size={15}
                    />
                  </span>
                </button>
              </div>
            )
          })}
        </section>
        <MilestoneDetail
          milestone={selected}
          expanded={expanded}
          onClose={() => setExpanded(false)}
        />
      </div>
      <p className={styles.mobileHint} aria-live="polite">
        {expanded
          ? 'Reviewing the selected change. Close it to return to the full graph.'
          : 'Choose any milestone to open its full change and evidence.'}
      </p>
    </PlaygroundLayout>
  )
}

const MilestoneDetail: React.FC<{
  milestone: Milestone
  expanded: boolean
  onClose: () => void
}> = ({ milestone, expanded, onClose }) => (
  <section
    className={`${styles.diffPanel} ${expanded ? styles.expandedDiff : ''}`}
    id={`milestone-${milestone.id}`}
    aria-live="polite"
    aria-label={`${milestone.title} change details`}
  >
    <div className={styles.diffHeader}>
      <span className={styles.diffDots} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>engineering/{milestone.id}.md</span>
      <span className={styles.diffBranch}>{milestone.branch}</span>
      <button type="button" onClick={onClose} aria-label="Close change details">
        <PlaygroundIcon name="close" size={15} />
      </button>
    </div>
    <div className={styles.diffBody}>
      <span className={styles.diffKicker}>COMMIT / {milestone.date}</span>
      <h2>{milestone.title}</h2>
      <p className={styles.diffRole}>{milestone.role}</p>
      <div className={styles.diffLines}>
        <div className={styles.diffHunk}>@@ career: {milestone.branch} @@</div>
        {milestone.changes.map((change, index) => (
          <div className={styles[`line-${change.type}`]} key={change.text}>
            <span className={styles.lineNumber}>{index + 1}</span>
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
