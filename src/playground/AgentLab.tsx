import Image from 'next/image'
import { useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { buildEntries } from './buildLogContent'
import styles from './AgentLab.module.scss'

export const AgentLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState(buildEntries[0].id)
  const [decisionIndex, setDecisionIndex] = useState(0)
  const entry =
    buildEntries.find((item) => item.id === selectedId) ?? buildEntries[0]

  return (
    <PlaygroundLayout
      eyebrow="Build log / engineering case studies"
      title="What changed. Why it worked."
      description="Short engineering case studies: the problem, the constraint, the architecture decision, and the outcome. No simulated production dashboards."
      current="agent-lab"
      wide
    >
      <div
        className={styles.buildPicker}
        role="group"
        aria-label="Choose an engineering case study"
      >
        {buildEntries.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={entry.id === item.id ? styles.activeBuild : undefined}
            aria-pressed={entry.id === item.id}
            onClick={() => {
              setSelectedId(item.id)
              setDecisionIndex(0)
            }}
          >
            <span>
              0{index + 1} / {item.label}
            </span>
            <strong>{item.title}</strong>
            <small>{item.summary}</small>
          </button>
        ))}
      </div>

      <article className={styles.buildArticle} aria-live="polite">
        <header className={styles.buildHeader}>
          <div>
            <span className={styles.buildKicker}>{entry.label}</span>
            <h2>{entry.title}</h2>
            <p>{entry.summary}</p>
          </div>
          <span className={styles.caseStudyTag}>
            CASE STUDY / {entry.id.toUpperCase()}
          </span>
        </header>

        <div className={styles.problemGrid}>
          <section>
            <span>01 / THE PROBLEM</span>
            <p>{entry.problem}</p>
          </section>
          <section>
            <span>02 / THE CONSTRAINT</span>
            <p>{entry.constraint}</p>
          </section>
        </div>

        <section
          className={styles.architecture}
          aria-labelledby="architecture-title"
        >
          <div className={styles.sectionHeading}>
            <span>03 / THE ARCHITECTURE</span>
            <h3 id="architecture-title">A system, not a black box.</h3>
          </div>
          {entry.image ? (
            <div className={styles.buildImage}>
              <Image
                src={entry.image}
                alt={entry.imageAlt ?? ''}
                fill
                sizes="(max-width: 900px) 95vw, 1100px"
              />
            </div>
          ) : (
            <div className={styles.architectureFlow}>
              {entry.architecture.map((part, index) => (
                <div className={styles.flowPart} key={part.name}>
                  <span className={styles.flowNumber}>0{index + 1}</span>
                  <PlaygroundIcon
                    name={
                      index === entry.architecture.length - 1 ? 'check' : 'grid'
                    }
                    size={21}
                  />
                  <strong>{part.name}</strong>
                  <small>{part.detail}</small>
                  {index < entry.architecture.length - 1 && (
                    <PlaygroundIcon name="arrow" size={18} />
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className={styles.decisions} aria-labelledby="decisions-title">
          <div
            className={styles.decisionTabs}
            role="group"
            aria-label="Architecture decisions"
          >
            {entry.decisions.map((decision, index) => (
              <button
                type="button"
                key={decision.title}
                onClick={() => setDecisionIndex(index)}
                aria-pressed={decisionIndex === index}
                className={
                  decisionIndex === index ? styles.activeDecision : undefined
                }
              >
                <span>0{index + 1}</span>
                {decision.title}
              </button>
            ))}
          </div>
          <div className={styles.decisionDetail}>
            <span>04 / WHY THIS CHOICE</span>
            <h3 id="decisions-title">{entry.decisions[decisionIndex].title}</h3>
            <p>{entry.decisions[decisionIndex].detail}</p>
          </div>
        </section>

        <section className={styles.buildOutcome}>
          <PlaygroundIcon name="check" size={23} />
          <div>
            <span>{entry.outcomeLabel}</span>
            <p>{entry.outcome}</p>
            <div className={styles.buildStack}>
              {entry.stack.map((item) => (
                <code key={item}>{item}</code>
              ))}
            </div>
          </div>
        </section>
        <footer className={styles.buildFooter}>
          <p>{entry.note}</p>
          <a href={entry.sourceUrl} target="_blank" rel="noreferrer">
            {entry.sourceLabel} <PlaygroundIcon name="external" size={14} />
          </a>
        </footer>
      </article>
    </PlaygroundLayout>
  )
}
