import { LegacyRef, useRef, useCallback, useState, useEffect } from 'react'
import {
  LandingHeader,
  Logo,
  SearchBar,
  LandingButton,
  LandingFooter,
} from 'src/components'
import { useExperience } from 'src/experience/ExperienceContext'
import { InteractiveHome } from 'src/experience/InteractiveHome'
import { IdentityBadge } from 'src/playground/IdentityBadge'
import { RecruiterSnapshot } from 'src/experience/RecruiterSnapshot'
import classNames from 'classnames'

import styles from './Landing.module.scss'

const quickPrompts = [
  'Who is Sabyasachi Seal?',
  'Show me his best projects',
  'What is his tech stack?',
]

interface LandingProps {
  searchText: string
  searchRef: LegacyRef<HTMLInputElement>
  onSearchClick: (query: string) => void
  onLuckyClick: VoidFunction
  onUserInteraction: VoidFunction
}

export const Landing: React.FC<LandingProps> = ({
  searchText,
  searchRef,
  onSearchClick,
  onLuckyClick,
  onUserInteraction,
}: LandingProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState(searchText)
  const [hasUserEdited, setHasUserEdited] = useState(false)
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const { startAsteroid, notify } = useExperience()
  const logoClickCount = useRef(0)
  const logoClickTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (logoClickTimeout.current) clearTimeout(logoClickTimeout.current)
    }
  }, [])

  const handleLogoClick = () => {
    logoClickCount.current += 1
    if (logoClickTimeout.current) clearTimeout(logoClickTimeout.current)
    logoClickTimeout.current = setTimeout(() => {
      logoClickCount.current = 0
    }, 1800)
    if (logoClickCount.current === 2) {
      notify('One more click. You know you want to.')
    }
    if (logoClickCount.current >= 3) {
      startAsteroid()
      logoClickCount.current = 0
    }
  }

  useEffect(() => {
    if (!hasUserEdited) {
      setQuery(searchText)
    }
  }, [hasUserEdited, searchText])

  const submitSearch = useCallback(() => {
    onUserInteraction()
    onSearchClick(hasUserEdited ? query : 'Sabyasachi Seal')
  }, [onSearchClick, onUserInteraction, query])

  const submitPrompt = useCallback(
    (prompt: string) => {
      onUserInteraction()
      setHasUserEdited(true)
      setQuery(prompt)
      onSearchClick(prompt)
    },
    [onSearchClick, onUserInteraction]
  )

  return (
    <div className={styles.container}>
      <LandingHeader />
      <main className={styles.landing}>
        <div className={styles.eyebrow}>
          <span className={styles.liveDot} />
          AI-powered portfolio search
        </div>
        <div
          className={styles.logo}
          title="Three clicks might be too many."
          onClick={handleLogoClick}
        >
          <Logo />
        </div>
        <h1 className={styles.identity}>Sabyasachi Seal</h1>
        <p className={styles.role}>
          GenAI &amp; ML Engineer at Tata Consultancy Services
        </p>
        <p className={styles.tagline}>
          Explore my work in AI, cloud and DevOps, plus my projects, writing,
          experience, and the things I&apos;m building.
        </p>
        <div
          className={classNames(styles.searchArea, {
            [styles.focused]: isSearchFocused,
          })}
        >
          <SearchBar
            clickFunc={submitSearch}
            searchRef={searchRef}
            searchText={query}
            placeholder="Ask anything about my work"
            onClick={() => {
              onUserInteraction()
              setIsSearchFocused(true)
            }}
            onFocus={() => setIsSearchFocused(true)}
            onChangeText={(value) => {
              onUserInteraction()
              setHasUserEdited(true)
              setQuery(value)
            }}
            landing
          />
          <div className={styles.searchHint}>
            <span>Press Enter to search</span>
            <span className={styles.shortcut}>⌘ K</span>
          </div>
        </div>
        <div className={styles.quickPrompts}>
          <span className={styles.quickLabel}>Try asking</span>
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className={styles.prompt}
              onClick={() => submitPrompt(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>
        <div className={styles.buttons}>
          <LandingButton onClick={submitSearch} buttonRef={buttonRef}>
            How can I help you ?
          </LandingButton>
          <LandingButton onClick={onLuckyClick}>
            I&apos;m Feeling Lucky
          </LandingButton>
        </div>
        <section
          className={styles.profileSection}
          aria-labelledby="profile-preview-title"
        >
          <div className={styles.profileCopy}>
            <span className={styles.profileKicker}>
              THE PERSON BEHIND THE SYSTEMS
            </span>
            <h2 id="profile-preview-title">
              Verified human. Occasionally caffeinated.
            </h2>
            <p>
              A little engineering context, a little personality. Move your
              pointer through the lanyard, drag the card, or flip it for the
              other side.
            </p>
            <span className={styles.profileInstruction}>
              Pointer, touch, and keyboard friendly.
            </span>
          </div>
          <IdentityBadge embedded />
        </section>
        <InteractiveHome
          query={hasUserEdited ? query : ''}
          onSuggestionClick={submitPrompt}
        />
        <div className={styles.trustRow}>
          <span>Live projects</span>
          <span>AI answers</span>
          <span>Human-written work</span>
        </div>
      </main>
      <LandingFooter />
    </div>
  )
}
