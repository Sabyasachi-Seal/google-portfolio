import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

interface ExperienceContextValue {
  paletteOpen: boolean
  asteroidActive: boolean
  readingMode: boolean
  notice: string
  openPalette: () => void
  closePalette: () => void
  startAsteroid: () => void
  closeAsteroid: () => void
  toggleReadingMode: () => void
  notify: (message: string) => void
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null)

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [asteroidActive, setAsteroidActive] = useState(false)
  const [readingMode, setReadingMode] = useState(false)
  const [notice, setNotice] = useState('')

  const openPalette = useCallback(() => {
    if (!asteroidActive) setPaletteOpen(true)
  }, [asteroidActive])
  const closePalette = useCallback(() => setPaletteOpen(false), [])
  const startAsteroid = useCallback(() => {
    setPaletteOpen(false)
    setAsteroidActive(true)
  }, [])
  const closeAsteroid = useCallback(() => setAsteroidActive(false), [])
  const toggleReadingMode = useCallback(
    () => setReadingMode((value) => !value),
    []
  )
  const notify = useCallback((message: string) => setNotice(message), [])

  useEffect(() => {
    document.body.classList.toggle('calm-mode', readingMode)
    return () => document.body.classList.remove('calm-mode')
  }, [readingMode])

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
      readingMode,
      notice,
      openPalette,
      closePalette,
      startAsteroid,
      closeAsteroid,
      toggleReadingMode,
      notify,
    }),
    [
      paletteOpen,
      asteroidActive,
      readingMode,
      notice,
      openPalette,
      closePalette,
      startAsteroid,
      closeAsteroid,
      toggleReadingMode,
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
