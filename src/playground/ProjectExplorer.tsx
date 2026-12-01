import Image from 'next/image'
import { useMemo, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { projectCategories, projects } from './content'
import styles from './ProjectExplorer.module.scss'

export const ProjectExplorer: React.FC = () => {
  const [category, setCategory] =
    useState<(typeof projectCategories)[number]>('All')
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) => category === 'All' || project.category === category
      ),
    [category]
  )
  const selected =
    projects.find((project) => project.id === selectedId) ?? filteredProjects[0]
  const selectedIndex = filteredProjects.findIndex(
    (project) => project.id === selected.id
  )

  const selectCategory = (value: (typeof projectCategories)[number]) => {
    setCategory(value)
    const firstMatch = projects.find(
      (project) => value === 'All' || project.category === value
    )
    if (firstMatch) setSelectedId(firstMatch.id)
  }

  const moveSelection = (direction: number) => {
    const nextIndex =
      (selectedIndex + direction + filteredProjects.length) %
      filteredProjects.length
    setSelectedId(filteredProjects[nextIndex].id)
  }

  return (
    <PlaygroundLayout
      eyebrow="Playground / selected work"
      title="Projects, not just repositories."
      description="Explore a few things I’ve built by the problems they solve. Every experiment links back to the real source."
      current="projects"
    >
      <div
        className={styles.filters}
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? styles.activeFilter : undefined}
            aria-pressed={category === item}
            onClick={() => selectCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <section
        className={styles.showcase}
        style={{ '--project-accent': selected.accent } as React.CSSProperties}
        aria-labelledby="selected-project-title"
      >
        <div className={styles.stage}>
          <div className={styles.stageGlow} aria-hidden="true" />
          <div className={styles.device}>
            <div className={styles.deviceTop} aria-hidden="true">
              <span className={styles.deviceMark} />
              <span>{selected.name}</span>
              <span className={styles.deviceStatus} />
            </div>
            {selected.image ? (
              <div className={styles.deviceImage}>
                <Image
                  src={selected.image}
                  alt={
                    selected.imageAlt ?? `${selected.name} project screenshot`
                  }
                  fill
                  sizes="(max-width: 950px) 90vw, 60vw"
                  priority={selectedIndex === 0}
                />
              </div>
            ) : (
              <div className={styles.deviceBody} aria-hidden="true">
                <span className={styles.deviceKicker}>
                  {selected.category} / {selected.index}
                </span>
                <span className={styles.deviceTitle}>{selected.name}</span>
                <div className={styles.deviceLines}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.deviceSymbol}>
                  <PlaygroundIcon
                    name={
                      selected.category === 'AI'
                        ? 'sparkles'
                        : selected.category === 'Automation'
                        ? 'grid'
                        : 'terminal'
                    }
                    size={58}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={styles.story}>
          <span className={styles.eyebrow}>
            Selected work · {selected.index}
          </span>
          <h2 id="selected-project-title">{selected.name}</h2>
          <p className={styles.lede}>{selected.summary}</p>
          <p className={styles.description}>{selected.description}</p>
          <div className={styles.stack} aria-label="Technologies used">
            {selected.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className={styles.actions}>
            <a
              href={selected.repo}
              target="_blank"
              rel="noreferrer"
              className={styles.repoLink}
            >
              View project
              <PlaygroundIcon name="arrow" size={16} />
            </a>
            {selected.demo && (
              <a
                href={selected.demo}
                target="_blank"
                rel="noreferrer"
                className={styles.demoLink}
              >
                {selected.demoLabel}
                <PlaygroundIcon name="external" size={13} />
              </a>
            )}
          </div>
          <div className={styles.pagination}>
            <button
              type="button"
              onClick={() => moveSelection(-1)}
              aria-label="Previous project"
            >
              <PlaygroundIcon name="back" size={17} />
            </button>
            <span>
              {String(selectedIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredProjects.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => moveSelection(1)}
              aria-label="Next project"
            >
              <PlaygroundIcon name="arrow" size={17} />
            </button>
          </div>
        </div>
      </section>

      <nav className={styles.projectNav} aria-label="Choose a project">
        {filteredProjects.map((project) => {
          const active = project.id === selected.id
          return (
            <button
              type="button"
              key={project.id}
              className={active ? styles.activeProject : undefined}
              aria-pressed={active}
              onClick={() => setSelectedId(project.id)}
            >
              <span className={styles.projectNavIndex}>{project.index}</span>
              <span className={styles.projectNavName}>{project.name}</span>
              <span className={styles.projectNavCategory}>
                {project.category}
              </span>
            </button>
          )
        })}
      </nav>
    </PlaygroundLayout>
  )
}
