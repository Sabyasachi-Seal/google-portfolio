import { useCallback, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { PlaygroundIcon } from 'src/playground/Icons'
import { PlaygroundLayout } from 'src/playground/PlaygroundLayout'
import {
  skillEdges as graphEdges,
  graphNodes,
  skillCategories,
  SkillCategory,
  SkillNode,
} from './skillData'
import styles from './SkillGraph.module.scss'

const SkillGraph3D = dynamic(() => import('./SkillGraph3D'), { ssr: false })

export const SkillGraph: React.FC = () => {
  const [selectedId, setSelectedId] = useState('agentic-ai')
  const [category, setCategory] =
    useState<(typeof skillCategories)[number]>('All')
  const [focus, setFocus] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const [is3D, setIs3D] = useState(false)
  const selected =
    graphNodes.find((node) => node.id === selectedId) ?? graphNodes[0]
  const neighbors = useMemo(
    () =>
      new Set([
        selectedId,
        ...graphEdges
          .filter((edge) => edge.from === selectedId || edge.to === selectedId)
          .flatMap((edge) => [edge.from, edge.to]),
      ]),
    [selectedId]
  )
  const positions = useMemo(() => {
    const visible = graphNodes.filter(
      (node) => category === 'All' || node.category === category
    )
    const positions = new Map<string, SkillNode & { x: number; y: number }>()
    const placeOrbit = (
      nodes: SkillNode[],
      radiusX: number,
      radiusY: number
    ) => {
      nodes.forEach((node, index) => {
        const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2
        positions.set(node.id, {
          ...node,
          x: 50 + Math.cos(angle) * radiusX,
          y: 50 + Math.sin(angle) * radiusY,
        })
      })
    }

    if (category === 'All') {
      placeOrbit(
        visible.filter(
          (node) => node.category === 'AI & Agents' && node.id !== 'agentic-ai'
        ),
        20,
        18
      )
      placeOrbit(
        visible.filter((node) =>
          ['Languages', 'Cloud & DevOps', 'Data & Backend'].includes(
            node.category
          )
        ),
        33,
        31
      )
      placeOrbit(
        visible.filter((node) => node.category === 'Projects'),
        44,
        43
      )
    } else if (category === 'AI & Agents') {
      placeOrbit(
        visible.filter((node) => node.id !== 'agentic-ai'),
        27,
        27
      )
    } else {
      placeOrbit(visible, 33, 32)
    }

    if (visible.some((node) => node.id === 'agentic-ai')) {
      const agent = graphNodes.find((node) => node.id === 'agentic-ai')!
      positions.set(agent.id, { ...agent, x: 50, y: 50 })
    }
    return positions
  }, [category])
  const visibleNodes = Array.from(positions.values())
  const links = graphEdges.filter(
    (edge) => positions.has(edge.from) && positions.has(edge.to)
  )

  const select = useCallback((node: SkillNode) => {
    setSelectedId(node.id)
    setFocus(false)
    setZoomed(true)
  }, [])

  return (
    <PlaygroundLayout
      eyebrow="Explore / the connected stack"
      title="Skills, and what connects them."
      description="A technology is more useful in context. Explore how languages, AI frameworks, cloud services, and projects connect in my work."
      current="skills"
      wide
    >
      <div className={styles.intro}>
        <span className={styles.graphIcon}>
          <PlaygroundIcon name="sparkles" size={22} />
        </span>
        <p>
          <strong>{graphNodes.length} technologies</strong> ·{' '}
          {graphEdges.length} documented relationships · select a node to see
          its role and related work.
        </p>
        <div className={styles.viewControls}>
          <button
            type="button"
            onClick={() => {
              setIs3D((value) => !value)
              setZoomed(false)
            }}
            aria-pressed={is3D}
            className={styles.view3DButton}
          >
            <PlaygroundIcon name="sparkles" size={14} />{' '}
            {is3D ? '2D graph' : 'Explore in 3D'}
          </button>
          <button
            type="button"
            onClick={() => setCategory('All')}
            aria-pressed={category === 'All'}
          >
            Full graph
          </button>
          <button
            type="button"
            onClick={() => {
              setFocus((value) => !value)
              setZoomed(false)
            }}
            aria-pressed={focus}
          >
            <PlaygroundIcon name="search" size={14} /> Focus selected
          </button>
        </div>
      </div>
      <div
        className={styles.filters}
        role="group"
        aria-label="Filter technology graph"
      >
        {skillCategories.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={category === item}
            className={category === item ? styles.activeFilter : undefined}
            onClick={() => {
              setCategory(item)
              setZoomed(false)
            }}
          >
            {item}
          </button>
        ))}
      </div>
      {is3D ? (
        <SkillGraph3D
          nodes={graphNodes}
          edges={graphEdges}
          selectedId={selectedId}
          onSelect={select}
          category={category}
          focus={focus}
        />
      ) : (
        <div className={styles.workspace}>
          <section
            className={styles.graphPanel}
            aria-label="Interactive technology relationship graph"
          >
            <div
              className={`${styles.graph} ${zoomed ? styles.zoomedGraph : ''}`}
              role="group"
              aria-label={`${visibleNodes.length} technologies shown`}
            >
              <svg
                className={styles.edges}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                {links.map((edge) => {
                  const start = positions.get(edge.from)!
                  const end = positions.get(edge.to)!
                  const connected =
                    (focus || zoomed) &&
                    (edge.from === selectedId || edge.to === selectedId)
                  return (
                    <path
                      key={`${edge.from}-${edge.to}`}
                      d={`M ${start.x} ${start.y} L ${end.x} ${end.y}`}
                      className={connected ? styles.connectedEdge : styles.edge}
                    />
                  )
                })}
              </svg>
              <div className={styles.centerNode} aria-hidden="true">
                <span>SS</span>
                <small>
                  BUILD
                  <br />
                  CONTEXT
                </small>
              </div>
              {visibleNodes.map((node) => {
                const isSelected = node.id === selectedId
                const related = neighbors.has(node.id)
                return (
                  <button
                    type="button"
                    className={`${styles.node} ${
                      isSelected ? styles.selectedNode : ''
                    } ${
                      (focus || zoomed) && !related ? styles.mutedNode : ''
                    } ${
                      (focus || zoomed) && related && !isSelected
                        ? styles.relatedNode
                        : ''
                    }`}
                    style={
                      {
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        '--node-color': node.color,
                      } as React.CSSProperties
                    }
                    key={node.id}
                    onClick={() => select(node)}
                    aria-pressed={isSelected}
                    aria-describedby={`skill-description-${node.id}`}
                  >
                    <span className={styles.nodeIcon}>
                      <PlaygroundIcon
                        name={node.icon}
                        size={node.featured ? 19 : 16}
                      />
                    </span>
                    <span className={styles.nodeName}>{node.name}</span>
                    <span className={styles.nodeType}>{node.category}</span>
                    <span
                      id={`skill-description-${node.id}`}
                      className={styles.srOnly}
                    >
                      {node.description}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className={styles.graphHint}>
              <PlaygroundIcon name="search" size={13} />
              <span>
                Click any technology to reveal its context and direct
                connections.
              </span>
            </div>
          </section>
          <aside className={styles.details} aria-live="polite">
            <div className={styles.detailHeader}>
              <span
                className={styles.detailIcon}
                style={{ color: selected.color }}
              >
                <PlaygroundIcon name={selected.icon} size={26} />
              </span>
              <div>
                <span className={styles.category}>{selected.category}</span>
                <h2>{selected.name}</h2>
              </div>
            </div>
            <p className={styles.description}>{selected.description}</p>
            <div className={styles.context}>
              <span>IN PRACTICE</span>
              <p>{selected.context}</p>
            </div>
            <div className={styles.connections}>
              <span>DIRECT CONNECTIONS</span>
              <div>
                {graphEdges
                  .filter(
                    (edge) =>
                      (edge.from === selectedId || edge.to === selectedId) &&
                      positions.has(edge.from) &&
                      positions.has(edge.to)
                  )
                  .map((edge) => {
                    const id = edge.from === selectedId ? edge.to : edge.from
                    const node = graphNodes.find((item) => item.id === id)!
                    return (
                      <button
                        type="button"
                        key={`${edge.from}-${edge.to}`}
                        onClick={() => select(node)}
                      >
                        <span style={{ background: node.color }} />
                        <span className={styles.connectionText}>
                          <strong>{node.name}</strong>
                          <small>{edge.relation}</small>
                        </span>
                        <PlaygroundIcon name="arrow" size={13} />
                      </button>
                    )
                  })}
              </div>
            </div>
            {selected.projects.length > 0 && (
              <div className={styles.projects}>
                <span>RELATED WORK</span>
                {selected.projects.map((project) => (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    key={project.name}
                  >
                    {project.name}
                    <PlaygroundIcon name="external" size={12} />
                  </a>
                ))}
              </div>
            )}
            <div className={styles.source}>
              <PlaygroundIcon name="check" size={13} />
              <span>
                Based on public projects, experience, and technical writing. No
                invented proficiency scores.
              </span>
            </div>
          </aside>
        </div>
      )}
      <p className={styles.metricNote}>
        Counts describe this curated evidence map—not proficiency scores, years
        of experience, or performance metrics. Select a node for its context,
        source projects, and explicitly named relationships.
      </p>
      <div className={styles.legend}>
        {Array.from(new Set(graphNodes.map((node) => node.category))).map(
          (item) => (
            <span key={item}>
              <span
                className={
                  styles[`legend-${item.toLowerCase().replace(/[^a-z]/g, '')}`]
                }
              />
              {item}
            </span>
          )
        )}
      </div>
    </PlaygroundLayout>
  )
}
