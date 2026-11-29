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

  const selectCategory = (value: (typeof projectCategories)[number]) => {
    setCategory(value)
    const firstMatch = projects.find(
      (project) => value === 'All' || project.category === value
    )
    if (firstMatch) setSelectedId(firstMatch.id)
  }

  const moveSelection = (direction: number) => {
    const currentIndex = filteredProjects.findIndex(
      (project) => project.id === selected.id
    )
    const nextIndex =
      (currentIndex + direction + filteredProjects.length) %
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

      <div className={styles.workspace}>
        <section className={styles.projectList} aria-label="Project results">
          <div className={styles.listHeader}>
            <span>{filteredProjects.length} selected results</span>
            <span>Click a project to inspect it</span>
          </div>
          <div className={styles.listScroll}>
            {filteredProjects.map((project) => (
              <button
                type="button"
                className={`${styles.projectRow} ${
                  selected.id === project.id ? styles.selectedRow : ''
                }`}
                onClick={() => setSelectedId(project.id)}
                aria-pressed={selected.id === project.id}
                key={project.id}
              >
                <span className={styles.projectIndex}>{project.index}</span>
                <span className={styles.rowContent}>
                  <span className={styles.projectCategory}>
                    {project.category}
                  </span>
                  <span className={styles.projectName}>{project.name}</span>
                  <span className={styles.projectSummary}>
                    {project.summary}
                  </span>
                </span>
                <span className={styles.rowArrow}>
                  <PlaygroundIcon name="arrow" size={18} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          className={styles.caseStudy}
          style={{ '--project-accent': selected.accent } as React.CSSProperties}
          aria-labelledby="selected-project-title"
        >
          <div className={styles.preview} aria-hidden="true">
            <div className={styles.previewBar}>
              <span />
              <span />
              <span />
              <span className={styles.previewAddress}>
                sabyasachiseal.com/projects/{selected.id}
              </span>
            </div>
            {selected.image ? (
              <div className={styles.previewImage}>
                <Image
                  src={selected.image}
                  alt={
                    selected.imageAlt ?? `${selected.name} project screenshot`
                  }
                  fill
                  sizes="(max-width: 950px) 90vw, 50vw"
                />
              </div>
            ) : (
              <div className={styles.previewBody}>
                <span className={styles.previewKicker}>
                  BUILD / {selected.category.toUpperCase()}
                </span>
                <span className={styles.previewTitle}>{selected.name}</span>
                <div className={styles.previewLines}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.previewShape}>
                  <PlaygroundIcon
                    name={
                      selected.category === 'AI'
                        ? 'sparkles'
                        : selected.category === 'Automation'
                        ? 'grid'
                        : 'terminal'
                    }
                    size={60}
                  />
                </div>
              </div>
            )}
            <span className={styles.previewNote}>
              {selected.image
                ? 'Actual project screenshot · source linked below'
                : 'Concept preview · repository links are live'}
            </span>
          </div>

          <div className={styles.caseBody}>
            <span className={styles.caseLabel}>
              SELECTED / {selected.index}
            </span>
            <h2 id="selected-project-title">{selected.name}</h2>
            <p className={styles.lede}>{selected.summary}</p>
            <p className={styles.description}>{selected.description}</p>
            <div className={styles.stack}>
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
                <PlaygroundIcon name="grid" size={16} />
                View source
                <PlaygroundIcon name="external" size={13} />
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
                {filteredProjects.findIndex(
                  (project) => project.id === selected.id
                ) + 1}{' '}
                / {filteredProjects.length}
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
      </div>
    </PlaygroundLayout>
  )
}
