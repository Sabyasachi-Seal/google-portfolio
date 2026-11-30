import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'

interface ExperienceContextValue {
  paletteOpen: boolean
  asteroidActive: boolean
  notice: string
  openPalette: () => void
  closePalette: () => void
  startAsteroid: () => void
  closeAsteroid: () => void
  notify: (message: string) => void
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null)

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [asteroidActive, setAsteroidActive] = useState(false)
  const [notice, setNotice] = useState('')
  const scrollLocks = useRef(0)
  const scrollPosition = useRef('')

  const openPalette = useCallback(() => {
    if (!asteroidActive) setPaletteOpen(true)
  }, [asteroidActive])
  const closePalette = useCallback(() => setPaletteOpen(false), [])
  const startAsteroid = useCallback(() => {
    setPaletteOpen(false)
    setAsteroidActive(true)
  }, [])
  const closeAsteroid = useCallback(() => setAsteroidActive(false), [])
  useEffect(() => {
    if (paletteOpen || asteroidActive) {
      if (scrollLocks.current === 0)
        scrollPosition.current = document.body.style.overflow
      scrollLocks.current += 1
      document.body.style.overflow = 'hidden'
    }
    return () => {
      scrollLocks.current = Math.max(0, scrollLocks.current - 1)
      if (scrollLocks.current === 0)
        document.body.style.overflow = scrollPosition.current
    }
  }, [paletteOpen, asteroidActive])

  const notify = useCallback((message: string) => setNotice(message), [])

  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(''), 4500)
    return () => window.clearTimeout(timeout)
  }, [notice])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!asteroidActive) setPaletteOpen((open) => !open)
      }
      if (event.key === 'Escape') setPaletteOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [asteroidActive])

  const value = useMemo(
    () => ({
      paletteOpen,
      asteroidActive,
      notice,
      openPalette,
      closePalette,
      startAsteroid,
      closeAsteroid,
      notify,
    }),
    [
      paletteOpen,
      asteroidActive,
      notice,
      openPalette,
      closePalette,
      startAsteroid,
      closeAsteroid,
      notify,
    ]
  )

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  )
}

export const useExperience = () => {
  const context = useContext(ExperienceContext)
  if (!context)
    throw new Error('useExperience must be used inside ExperienceProvider')
  return context
}
