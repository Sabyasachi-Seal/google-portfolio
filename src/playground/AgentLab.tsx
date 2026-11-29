import { useEffect, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { agentScenarios } from './content'
import styles from './AgentLab.module.scss'

const nodeIcons: Record<string, string> = {
  prompt: 'terminal',
  plan: 'sparkles',
  agents: 'people',
  tools: 'grid',
  cloud: 'sun',
}

export const AgentLab: React.FC = () => {
  const [scenarioId, setScenarioId] = useState(agentScenarios[0].id)
  const [activeStep, setActiveStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [selectedNode, setSelectedNode] = useState(0)
  const scenario =
    agentScenarios.find((item) => item.id === scenarioId) ?? agentScenarios[0]
  const node = scenario.nodes[selectedNode]

  useEffect(() => {
    if (!playing) return
    if (activeStep >= scenario.nodes.length) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(
      () => setActiveStep((step) => step + 1),
      1150
    )
    return () => window.clearTimeout(timer)
  }, [activeStep, playing, scenario.nodes.length])

  const chooseScenario = (id: string) => {
    setScenarioId(id)
    setActiveStep(-1)
    setPlaying(false)
    setSelectedNode(0)
  }

  const run = () => {
    if (activeStep >= scenario.nodes.length) setActiveStep(0)
    else if (activeStep === -1) setActiveStep(0)
    setPlaying(true)
  }

  const next = () => {
    setPlaying(false)
    setActiveStep((step) => Math.min(step + 1, scenario.nodes.length))
  }

  const reset = () => {
    setPlaying(false)
    setActiveStep(-1)
  }

  const finished = activeStep >= scenario.nodes.length

  return (
    <PlaygroundLayout
      eyebrow="Playground / agent-lab"
      title="From prompt to production."
      description="An interactive map of how agentic systems can reason, use tools, and solve problems in the cloud. Pick a scenario and trace the workflow."
      current="agent-lab"
    >
      <div
        className={styles.scenarioPicker}
        role="group"
        aria-label="Choose an agentic AI scenario"
      >
        {agentScenarios.map((item) => (
          <button
            type="button"
            key={item.id}
            className={
              scenario.id === item.id ? styles.selectedScenario : undefined
            }
            onClick={() => chooseScenario(item.id)}
            aria-pressed={scenario.id === item.id}
          >
            <span>{item.name}</span>
            <small>{item.summary}</small>
          </button>
        ))}
      </div>

      <section
        className={styles.lab}
        aria-label={`${scenario.name} architecture visualization`}
      >
        <div className={styles.labHeader}>
          <div>
            <span className={styles.kicker}>
              ARCHITECTURE TRACE / {scenario.id.toUpperCase()}
            </span>
            <h2>{scenario.name}</h2>
          </div>
          <span
            className={`${styles.status} ${playing ? styles.running : ''} ${
              finished ? styles.complete : ''
            }`}
          >
            <span />
            {finished
              ? 'Trace complete'
              : playing
              ? 'Running trace'
              : activeStep >= 0
              ? 'Paused'
              : 'Ready to explore'}
          </span>
        </div>
        <div className={styles.prompt}>
          <span>INPUT</span>
          <p>{scenario.prompt}</p>
        </div>
        <div className={styles.pipeline}>
          {scenario.nodes.map((item, index) => (
            <div className={styles.nodeSegment} key={item.id}>
              <button
                type="button"
                className={`${styles.node} ${
                  index === selectedNode ? styles.selectedNode : ''
                } ${index <= activeStep ? styles.reachedNode : ''}`}
                onClick={() => setSelectedNode(index)}
                aria-pressed={selectedNode === index}
                aria-label={`${item.name}: ${item.description}`}
              >
                <span className={styles.nodeNumber}>0{index + 1}</span>
                <span className={styles.nodeIcon}>
                  <PlaygroundIcon name={nodeIcons[item.id]} size={26} />
                </span>
                <span className={styles.nodeName}>{item.name}</span>
                <span className={styles.nodeType}>{item.type}</span>
                <span className={styles.nodeState}>
                  {index < activeStep ? '✓' : index === activeStep ? '●' : '○'}
                </span>
              </button>
              {index < scenario.nodes.length - 1 && (
                <div
                  className={`${styles.connector} ${
                    index < activeStep ? styles.activeConnector : ''
                  }`}
                  aria-hidden="true"
                >
                  <span />
                  <PlaygroundIcon name="arrow" size={17} />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className={styles.traceDetails}>
          <div>
            <span className={styles.detailKicker}>
              SELECTED COMPONENT / {node.type.toUpperCase()}
            </span>
            <h3>{node.name}</h3>
            <p>{node.description}</p>
            <span className={styles.technology}>{node.tech}</span>
          </div>
          <div
            className={`${styles.response} ${
              finished ? styles.visibleResponse : ''
            }`}
            aria-live="polite"
          >
            <span>
              <PlaygroundIcon name="sparkles" size={16} /> OUTCOME
            </span>
            <p>
              {finished
                ? scenario.response
                : 'Run the complete trace to see the scenario outcome.'}
            </p>
          </div>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.primaryControl}
            onClick={playing ? () => setPlaying(false) : run}
          >
            <PlaygroundIcon name={playing ? 'pause' : 'play'} size={16} />
            {playing
              ? 'Pause trace'
              : finished
              ? 'Run again'
              : activeStep >= 0
              ? 'Continue trace'
              : 'Run trace'}
          </button>
          <button type="button" onClick={next} disabled={finished}>
            <PlaygroundIcon name="next" size={16} /> Next step
          </button>
          <button type="button" onClick={reset}>
            <PlaygroundIcon name="reset" size={16} /> Reset
          </button>
          <span>Tip: select any node to inspect its role.</span>
        </div>
      </section>
      <p className={styles.disclaimer}>
        A visual explanation of representative architecture patterns, not a live
        production system or a simulation of private infrastructure.
      </p>
    </PlaygroundLayout>
  )
}
