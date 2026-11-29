import { useEffect, useMemo, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { useExperience } from 'src/experience/ExperienceContext'
import { labScenarios } from './labContent'
import styles from './AgentLab.module.scss'

export const AgentLab: React.FC = () => {
  const { readingMode } = useExperience()
  const [scenarioId, setScenarioId] = useState(labScenarios[0].id)
  const [activeStep, setActiveStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [selectedStep, setSelectedStep] = useState(0)
  const scenario =
    labScenarios.find((item) => item.id === scenarioId) ?? labScenarios[0]
  const step = scenario.steps[selectedStep]
  const reached = Math.max(activeStep, selectedStep)
  const completed = activeStep >= scenario.steps.length - 1
  const progress = Math.min(
    100,
    ((activeStep + 1) / scenario.steps.length) * 100
  )
  const trace = useMemo(
    () => scenario.steps.slice(0, Math.max(activeStep + 1, 1)),
    [scenario, activeStep]
  )

  useEffect(() => {
    if (!playing || completed || readingMode) return
    const timer = window.setTimeout(() => {
      setActiveStep((current) =>
        Math.min(current + 1, scenario.steps.length - 1)
      )
      setSelectedStep((current) =>
        Math.min(current + 1, scenario.steps.length - 1)
      )
    }, 2300)
    return () => window.clearTimeout(timer)
  }, [playing, completed, readingMode, scenario.steps.length])

  useEffect(() => {
    if (completed || readingMode) setPlaying(false)
  }, [completed, readingMode])

  const chooseScenario = (id: string) => {
    setScenarioId(id)
    setActiveStep(0)
    setSelectedStep(0)
    setPlaying(false)
  }

  const selectStep = (index: number) => {
    setSelectedStep(index)
    setPlaying(false)
  }

  const next = () => {
    setActiveStep((current) => Math.min(current + 1, scenario.steps.length - 1))
    setSelectedStep((current) =>
      Math.min(current + 1, scenario.steps.length - 1)
    )
    setPlaying(false)
  }

  const reset = () => {
    setActiveStep(0)
    setSelectedStep(0)
    setPlaying(false)
  }

  return (
    <PlaygroundLayout
      eyebrow="Playground / system stories"
      title="What actually happens inside the system."
      description="Don’t just watch nodes light up. Follow the question, the agent’s plan, the tool calls, the evidence, and the decision that comes out the other side."
      current="agent-lab"
    >
      <div className={styles.intro}>
        <span className={styles.introIcon}>
          <PlaygroundIcon name="sparkles" size={23} />
        </span>
        <p>
          Four architectures from my work, explained step by step. Example
          payloads illustrate the flow; they are not live production traces.
        </p>
        <span className={styles.realTag}>PUBLIC CASE STUDIES</span>
      </div>
      <div
        className={styles.scenarioPicker}
        role="group"
        aria-label="Choose a system case study"
      >
        {labScenarios.map((item) => (
          <button
            type="button"
            key={item.id}
            className={
              scenario.id === item.id ? styles.selectedScenario : undefined
            }
            onClick={() => chooseScenario(item.id)}
            aria-pressed={scenario.id === item.id}
          >
            <span className={styles.scenarioCategory}>{item.category}</span>
            <strong>{item.name}</strong>
            <small>{item.summary}</small>
          </button>
        ))}
      </div>

      <section
        className={styles.lab}
        aria-label={`${scenario.name} interactive system walkthrough`}
      >
        <div className={styles.labHeader}>
          <div>
            <span className={styles.kicker}>
              SYSTEM STORY / {scenario.id.toUpperCase()}
            </span>
            <h2>{scenario.name}</h2>
            <p>{scenario.problem}</p>
          </div>
          <span
            className={`${styles.status} ${playing ? styles.running : ''} ${
              completed ? styles.complete : ''
            }`}
          >
            <span />
            {completed
              ? 'Story complete'
              : playing
              ? 'Playing story'
              : `Step ${selectedStep + 1} of ${scenario.steps.length}`}
          </span>
        </div>

        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-label="Story progress"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className={styles.pipeline} role="group" aria-label="Story steps">
          {scenario.steps.map((item, index) => (
            <div className={styles.nodeSegment} key={item.id}>
              <button
                type="button"
                className={`${styles.node} ${
                  index === selectedStep ? styles.selectedNode : ''
                } ${index <= reached ? styles.reachedNode : ''}`}
                onClick={() => selectStep(index)}
                aria-pressed={selectedStep === index}
                aria-describedby={`lab-step-${scenario.id}-${item.id}`}
              >
                <span className={styles.nodeNumber}>0{index + 1}</span>
                <span
                  className={styles.nodeIcon}
                  style={{ color: item.accent }}
                >
                  <PlaygroundIcon name={item.icon} size={24} />
                </span>
                <span className={styles.nodeName}>{item.kind}</span>
                <span className={styles.nodeType}>
                  {item.label.split(' / ')[1]}
                </span>
                <span className={styles.nodeState} aria-hidden="true">
                  {index < activeStep ? '✓' : index === activeStep ? '●' : '○'}
                </span>
                <span
                  id={`lab-step-${scenario.id}-${item.id}`}
                  className={styles.stepDescription}
                >
                  {item.title}. {item.summary}
                </span>
              </button>
              {index < scenario.steps.length - 1 && (
                <div
                  className={`${styles.connector} ${
                    index < activeStep ? styles.activeConnector : ''
                  }`}
                  aria-hidden="true"
                >
                  <span />
                  <PlaygroundIcon name="arrow" size={16} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.storyGrid}>
          <article
            className={styles.stepCard}
            style={{ '--step-accent': step.accent } as React.CSSProperties}
          >
            <span className={styles.detailKicker}>
              {step.label} · {step.kind.toUpperCase()}
            </span>
            <h3>{step.title}</h3>
            <p className={styles.stepSummary}>{step.summary}</p>
            <p className={styles.stepDetail}>{step.detail}</p>
            <div className={styles.payload}>
              {step.payload.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <code>{item.value}</code>
                </div>
              ))}
            </div>
          </article>
          <aside className={styles.tracePanel}>
            <div className={styles.traceHeader}>
              <span>EVENT TRACE</span>
              <span>
                {trace.length} / {scenario.steps.length}
              </span>
            </div>
            <div className={styles.traceList}>
              {trace.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => selectStep(index)}
                  className={
                    index === selectedStep ? styles.activeTrace : undefined
                  }
                >
                  <span
                    className={styles.traceDot}
                    style={{ background: item.accent }}
                  />
                  <span>
                    <strong>{item.kind}</strong>
                    <small>{item.label}</small>
                  </span>
                  {index < trace.length - 1 && (
                    <span className={styles.traceLine} />
                  )}
                </button>
              ))}
              {!completed && (
                <span className={styles.waiting}>
                  <span className={styles.traceDot} />{' '}
                  {playing
                    ? 'Next event arriving…'
                    : 'Continue the story to see the next event.'}
                </span>
              )}
            </div>
          </aside>
        </div>

        <div className={styles.outcome}>
          <div className={styles.outcomeIcon}>
            <PlaygroundIcon name="check" size={19} />
          </div>
          <div>
            <span>{completed ? 'WHAT CHANGED' : 'THE DESTINATION'}</span>
            <p>{scenario.outcome}</p>
            <small>{scenario.outcomeMetric}</small>
          </div>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.primaryControl}
            onClick={
              playing
                ? () => setPlaying(false)
                : () => {
                    if (completed) reset()
                    setPlaying(true)
                  }
            }
          >
            <PlaygroundIcon name={playing ? 'pause' : 'play'} size={16} />
            {playing
              ? 'Pause story'
              : completed
              ? 'Play again'
              : activeStep > 0
              ? 'Continue story'
              : 'Play the story'}
          </button>
          <button type="button" onClick={next} disabled={completed}>
            <PlaygroundIcon name="next" size={16} /> Next step
          </button>
          <button type="button" onClick={reset}>
            <PlaygroundIcon name="reset" size={16} /> Start over
          </button>
          <span>
            Tip: click any event to inspect its input, reasoning, and evidence.
          </span>
        </div>
      </section>
      <div className={styles.sources}>
        <p className={styles.disclaimer}>{scenario.sourceNote}</p>
        <div>
          {scenario.sources.map((source) => (
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              key={source.url}
            >
              {source.label}
              <PlaygroundIcon name="external" size={13} />
            </a>
          ))}
        </div>
      </div>
    </PlaygroundLayout>
  )
}
