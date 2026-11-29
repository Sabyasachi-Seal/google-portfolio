import { FormEvent, useRef, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import { PlaygroundLayout } from './PlaygroundLayout'
import { careerEntries, communities } from './content'
import styles from './CareerTerminal.module.scss'

const commands = [
  { command: 'whoami', description: 'A quick introduction' },
  { command: 'SELECT * FROM career', description: 'The complete timeline' },
  { command: 'experience --current', description: 'What I’m building now' },
  { command: 'education', description: 'Computer science and communities' },
  { command: 'communities', description: 'People I build and learn with' },
  { command: 'contact', description: 'Ways to say hello' },
  { command: 'help', description: 'All available commands' },
]

type Entry = { id: number; command: string; type: 'command' | 'error' }

export const CareerTerminal: React.FC = () => {
  const [input, setInput] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [activeCommand, setActiveCommand] = useState('SELECT * FROM career')
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)

  const runCommand = (rawCommand: string) => {
    const command = rawCommand.trim()
    if (!command) return
    const normalized = command.toLowerCase().replace(/\s+/g, ' ')
    const known =
      commands.some(({ command: item }) => item.toLowerCase() === normalized) ||
      normalized === 'clear'
    setEntries((previous) => [
      ...previous,
      { id: nextId.current++, command, type: known ? 'command' : 'error' },
    ])
    if (normalized === 'clear') {
      setEntries([])
      setActiveCommand('')
    } else if (known) {
      setActiveCommand(
        commands.find(({ command: item }) => item.toLowerCase() === normalized)
          ?.command ?? 'help'
      )
    } else {
      setActiveCommand('error')
    }
    setInput('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    runCommand(input)
  }

  const showEntries = (command: string) => {
    switch (command.toLowerCase()) {
      case 'whoami':
        return (
          <div className={styles.answer}>
            <span className={styles.answerLabel}>
              Sabyasachi Seal · GenAI and ML Engineer
            </span>
            <p>
              I build AI, cloud and automation systems in Kolkata, India. I also
              enjoy turning complex technology into things people can understand
              and use.
            </p>
            <span className={styles.muted}>
              Currently at Tata Consultancy Services · Always interested in a
              good technical problem.
            </span>
          </div>
        )
      case 'experience --current':
        return <CareerCard entry={careerEntries[0]} current />
      case 'education':
        return <CareerCard entry={careerEntries[2]} />
      case 'communities':
        return (
          <div className={styles.communityGrid}>
            {communities.map((community) => (
              <a
                href={community.url}
                target="_blank"
                rel="noreferrer"
                key={community.name}
              >
                <span>
                  {community.name}
                  <PlaygroundIcon name="external" size={13} />
                </span>
                <p>{community.detail}</p>
              </a>
            ))}
          </div>
        )
      case 'contact':
        return (
          <div className={styles.answer}>
            <span className={styles.answerLabel}>Open a connection</span>
            <p>
              For a technical conversation, collaboration, or a good cloud
              story:
            </p>
            <div className={styles.contactLinks}>
              <a href="mailto:iam.sabyasachi.seal@gmail.com">
                iam.sabyasachi.seal@gmail.com{' '}
                <PlaygroundIcon name="arrow" size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/sabyasachi-seal-4461711bb/"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <PlaygroundIcon name="external" size={13} />
              </a>
            </div>
          </div>
        )
      case 'help':
        return (
          <div className={styles.helpList}>
            {commands.map(({ command, description }) => (
              <button
                type="button"
                key={command}
                onClick={() => runCommand(command)}
              >
                <code>{command}</code>
                <span>{description}</span>
              </button>
            ))}
            <div>
              <code>clear</code>
              <span>Clear the terminal output</span>
            </div>
          </div>
        )
      case 'error':
        return (
          <p className={styles.error}>
            Command not recognized. Try{' '}
            <button type="button" onClick={() => runCommand('help')}>
              help
            </button>{' '}
            to see what this terminal understands.
          </p>
        )
      case '':
        return (
          <p className={styles.muted}>
            Terminal cleared. What would you like to know?
          </p>
        )
      default:
        return careerEntries.map((entry) => (
          <CareerCard entry={entry} key={entry.organization} />
        ))
    }
  }

  return (
    <PlaygroundLayout
      eyebrow="Playground / career.sh"
      title="SELECT * FROM career."
      description="A timeline you can query. Click a suggested command or type your own—no actual SQL knowledge necessary."
      current="career"
    >
      <div className={styles.workspace}>
        <section
          className={styles.terminal}
          aria-label="Interactive career terminal"
        >
          <div className={styles.terminalHeader}>
            <div className={styles.windowButtons} aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className={styles.terminalTitle}>
              sabyasachi@portfolio: ~/career
            </span>
            <span className={styles.session}>interactive</span>
          </div>
          <div className={styles.terminalBody}>
            <div className={styles.welcome}>
              <PlaygroundIcon name="terminal" size={20} />
              <p>
                Welcome to career.sh. This terminal only knows the public stuff.
                <br />
                Type{' '}
                <button type="button" onClick={() => runCommand('help')}>
                  help
                </button>{' '}
                to see its limits.
              </p>
            </div>
            <div className={styles.suggestions}>
              {commands.slice(0, 5).map(({ command }) => (
                <button
                  type="button"
                  key={command}
                  onClick={() => runCommand(command)}
                >
                  {command}
                </button>
              ))}
            </div>
            <div className={styles.history} aria-live="polite">
              {entries.map((entry) => (
                <div className={styles.historyEntry} key={entry.id}>
                  <span className={styles.prompt}>sabyasachi@portfolio:~$</span>
                  <span
                    className={
                      entry.type === 'error' ? styles.error : undefined
                    }
                  >
                    {entry.command}
                  </span>
                </div>
              ))}
              <div className={styles.output}>{showEntries(activeCommand)}</div>
            </div>
            <form className={styles.inputRow} onSubmit={submit}>
              <label htmlFor="career-command" className={styles.prompt}>
                sabyasachi@portfolio:~$
              </label>
              <input
                ref={inputRef}
                id="career-command"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="try whoami"
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" aria-label="Run command">
                <PlaygroundIcon name="arrow" size={18} />
              </button>
            </form>
          </div>
        </section>
        <aside className={styles.sidebar}>
          <span className={styles.sideKicker}>QUERY CHEAT SHEET</span>
          <h2>Ask a better question.</h2>
          <p>
            Each command returns a readable view of my experience, education, or
            communities. Nothing here needs a database connection.
          </p>
          <div className={styles.commandList}>
            {commands.map(({ command, description }) => (
              <button
                type="button"
                key={command}
                onClick={() => runCommand(command)}
                className={
                  activeCommand === command ? styles.activeCommand : undefined
                }
              >
                <code>{command}</code>
                <span>{description}</span>
                <PlaygroundIcon name="arrow" size={14} />
              </button>
            ))}
          </div>
          <div className={styles.tip}>
            <PlaygroundIcon name="sparkles" size={16} />
            <span>
              Tip: the default query returns the whole timeline, not just
              employment.
            </span>
          </div>
        </aside>
      </div>
    </PlaygroundLayout>
  )
}

const CareerCard: React.FC<{
  entry: (typeof careerEntries)[number]
  current?: boolean
}> = ({ entry, current }) => (
  <article className={styles.careerCard}>
    <div className={styles.careerTop}>
      <span className={styles.period}>{entry.period}</span>
      {current && <span className={styles.currentBadge}>CURRENT</span>}
    </div>
    <h3>{entry.role}</h3>
    <span className={styles.organization}>
      {entry.organization} · {entry.location}
    </span>
    <p>{entry.detail}</p>
    <div className={styles.skillList}>
      {entry.skills.map((skill) => (
        <span key={skill}>{skill}</span>
      ))}
    </div>
  </article>
)
