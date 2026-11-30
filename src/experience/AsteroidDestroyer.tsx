import { useEffect, useRef, useState } from 'react'
import { useExperience } from './ExperienceContext'
import { PlaygroundIcon } from 'src/playground/Icons'
import { GAME_DURATION, profileFacts, ProfileFact } from './gameContent'
import styles from './AsteroidDestroyer.module.scss'

interface Point {
  x: number
  y: number
}
interface Target {
  id: number
  fact: ProfileFact
  x: number
  y: number
  origin: Point
  destination: Point
  width: number
  height: number
  progress: number
  speed: number
  rotation: number
  side: 'left' | 'right' | 'top' | 'bottom'
}
interface Particle extends Point {
  id: number
  velocity: Point
  radius: number
  color: string
  life: number
}
interface Beam extends Point {
  id: number
  target: Point
  color: string
  life: number
}
interface FloatText extends Point {
  id: number
  text: string
  color: string
  life: number
}
interface GameSnapshot {
  time: number
  energy: number
  level: number
  combo: number
  hits: number
  shots: number
  remaining: number
}

const viewport = () => ({
  // clientX/clientY and fixed CSS positioning share layout-viewport coordinates.
  width: window.innerWidth,
  height: window.innerHeight,
  left: 0,
  top: 0,
})
const centerOfScreen = (): Point => {
  const bounds = viewport()
  return {
    x: bounds.left + bounds.width / 2,
    y: bounds.top + bounds.height / 2,
  }
}
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

export const AsteroidDestroyer: React.FC = () => {
  const { asteroidActive, closeAsteroid } = useExperience()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cursorRef = useRef<Point>({ x: 0, y: 0 })
  const targetsRef = useRef<Target[]>([])
  const remainingFacts = useRef<ProfileFact[]>([])
  const scoreRef = useRef(0)
  const energyRef = useRef(100)
  const comboRef = useRef(0)
  const shotsRef = useRef(0)
  const hitsRef = useRef(0)
  const timeRef = useRef(GAME_DURATION)
  const levelRef = useRef(1)
  const finishedRef = useRef(false)
  const lastShotRef = useRef(0)
  const startGameRef = useRef<() => void>(() => undefined)
  const finishGameRef = useRef<
    (reason: 'time' | 'energy' | 'complete') => void
  >(() => undefined)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)
  const [score, setScore] = useState(0)
  const [snapshot, setSnapshot] = useState<GameSnapshot>({
    time: GAME_DURATION,
    energy: 100,
    level: 1,
    combo: 0,
    hits: 0,
    shots: 0,
    remaining: profileFacts.length,
  })
  const [discovered, setDiscovered] = useState<ProfileFact[]>([])
  const [showLog, setShowLog] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [message, setMessage] = useState(
    'Your profile is under attack. Defend it with curiosity.'
  )
  const [reducedMotion, setReducedMotion] = useState(false)
  const [runId, setRunId] = useState(0)

  useEffect(() => {
    if (!asteroidActive) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (showLog) setShowLog(false)
      else closeAsteroid()
    }
    window.addEventListener('keydown', handleEscape, true)
    return () => window.removeEventListener('keydown', handleEscape, true)
  }, [asteroidActive, closeAsteroid, showLog])

  useEffect(() => {
    if (!showLog) return
    logTriggerRef.current = document.activeElement as HTMLElement
    const dialog = logRef.current
    const getControls = () =>
      Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input, [tabindex="0"]'
        ) ?? []
      )
    getControls()[0]?.focus()
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const controls = getControls()
      if (!controls.length) return
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', trapFocus)
    return () => {
      document.removeEventListener('keydown', trapFocus)
      logTriggerRef.current?.focus()
    }
  }, [showLog])
  const logRef = useRef<HTMLElement>(null)
  const logTriggerRef = useRef<HTMLElement | null>(null)
  const restartTimerRef = useRef<number | null>(null)
  const animationFrameRef = useRef(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(media.matches)
    updatePreference()
    media.addEventListener('change', updatePreference)
    return () => media.removeEventListener('change', updatePreference)
  }, [])

  const finishGame = (reason: 'time' | 'energy' | 'complete') => {
    if (finishedRef.current) return
    finishedRef.current = true
    setStarted(false)
    setFinished(true)
    setIsComplete(reason === 'complete')
    setMessage(
      reason === 'energy'
        ? 'The signal was overwhelmed. Your curiosity is still intact.'
        : reason === 'complete'
        ? 'Every fragment of the profile recovered. A flawless investigation.'
        : 'Time’s up. Every fact you found is yours to keep.'
    )
  }
  finishGameRef.current = finishGame

  useEffect(() => {
    if (!asteroidActive) return
    setStarted(false)
    setFinished(false)
    if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current)
    restartTimerRef.current = null
    lastShotRef.current = 0
    setDiscovered([])
    setShowLog(false)
    setIsComplete(false)
    setMessage('Your profile is under attack. Defend it with curiosity.')
    setScore(0)
    scoreRef.current = 0
    energyRef.current = 100
    comboRef.current = 0
    shotsRef.current = 0
    hitsRef.current = 0
    timeRef.current = GAME_DURATION
    levelRef.current = 1
    finishedRef.current = false
    targetsRef.current = []
    remainingFacts.current = [...profileFacts]
    setSnapshot({
      time: GAME_DURATION,
      energy: 100,
      level: 1,
      combo: 0,
      hits: 0,
      shots: 0,
      remaining: profileFacts.length,
    })
    return () => {
      if (restartTimerRef.current) window.clearTimeout(restartTimerRef.current)
      restartTimerRef.current = null
    }
  }, [asteroidActive, runId])

  const startGame = () => {
    if (finishedRef.current) return
    setStarted(true)
    setMessage(
      'Incoming facts. Aim, click, and recover what makes Sabyasachi… Sabyasachi.'
    )
  }
  startGameRef.current = startGame

  const restart = () => {
    if (restartTimerRef.current !== null) return
    cancelAnimationFrame(animationFrameRef.current)
    setRunId((id) => id + 1)
    restartTimerRef.current = window.setTimeout(() => {
      restartTimerRef.current = null
      startGameRef.current()
    }, 100)
  }

  useEffect(() => {
    if (!asteroidActive || !started || finished || showLog) return
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const particles: Particle[] = []
    const beams: Beam[] = []
    const floatTexts: FloatText[] = []
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    let animationId = 0
    let id = 0
    let active = true
    let lastTime = performance.now()
    let lastSpawn = lastTime - 1000
    let lastUiUpdate = lastTime
    let lastTimeUpdate = lastTime
    const deadline = lastTime + timeRef.current * 1000
    let bounds = viewport()
    let cursorInitialized = false
    let targetCount = 0
    const diagnostics = {
      getTargets: () =>
        targetsRef.current.map(({ fact, x, y, width, height, progress }) => ({
          id: fact.id,
          title: fact.title,
          x,
          y,
          width,
          height,
          progress,
        })),
      getState: () => ({
        score: scoreRef.current,
        energy: energyRef.current,
        time: timeRef.current,
        level: levelRef.current,
        shots: shotsRef.current,
        hits: hitsRef.current,
        remaining: remainingFacts.current.length,
      }),
    }
    if (process.env.NODE_ENV === 'development') {
      ;(
        window as unknown as { collectFactsDebug?: typeof diagnostics }
      ).collectFactsDebug = diagnostics
    }

    const targetGeometry = (side: Target['side'], index: number) => {
      const width = Math.min(188, Math.max(125, bounds.width * 0.16))
      const height = bounds.width < 600 ? 86 : 104
      const center = centerOfScreen()
      const coreHalfWidth = Math.min(260, bounds.width * 0.68) / 2
      let origin: Point
      let destination: Point
      if (side === 'left') {
        origin = {
          x: bounds.left - width,
          y:
            bounds.top +
            155 +
            (index % 3) * Math.max(70, (bounds.height - 310) / 3),
        }
        destination = {
          x: center.x - coreHalfWidth - width / 2 + 4,
          y: origin.y,
        }
      } else if (side === 'right') {
        origin = {
          x: bounds.left + bounds.width + width,
          y:
            bounds.top +
            155 +
            (index % 3) * Math.max(70, (bounds.height - 310) / 3),
        }
        destination = {
          x: center.x + coreHalfWidth + width / 2 - 4,
          y: origin.y,
        }
      } else if (side === 'top') {
        origin = {
          x: center.x + ((index % 3) - 1) * bounds.width * 0.22,
          y: bounds.top - height,
        }
        destination = { x: origin.x, y: center.y - 49 - height / 2 + 4 }
      } else {
        origin = {
          x: center.x + ((index % 3) - 1) * bounds.width * 0.22,
          y: bounds.top + bounds.height + height,
        }
        destination = { x: origin.x, y: center.y + 49 + height / 2 - 4 }
      }
      return { width, height, origin, destination }
    }
    const resize = () => {
      const previous = bounds
      bounds = viewport()
      canvas.width = Math.round(bounds.width * ratio)
      canvas.height = Math.round(bounds.height * ratio)
      canvas.style.width = `${bounds.width}px`
      canvas.style.height = `${bounds.height}px`
      canvas.style.left = `${bounds.left}px`
      canvas.style.top = `${bounds.top}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      targetsRef.current.forEach((target, index) => {
        const geometry = targetGeometry(target.side, index)
        const oldTravel = target.side === 'left' || target.side === 'right'
        const oldProgress = target.progress
        target.width = geometry.width
        target.height = geometry.height
        target.origin = geometry.origin
        target.destination = geometry.destination
        if (oldTravel && previous.width !== bounds.width) {
          target.origin.y = bounds.top + (target.origin.y - previous.top)
          target.destination.y = target.origin.y
        }
        target.progress = oldProgress
        const progress = Math.min(target.progress, 1)
        target.x =
          target.origin.x + (target.destination.x - target.origin.x) * progress
        target.y =
          target.origin.y + (target.destination.y - target.origin.y) * progress
      })
      if (!cursorInitialized) {
        cursorRef.current = centerOfScreen()
        cursorInitialized = true
      } else {
        cursorRef.current.x = Math.min(
          bounds.left + bounds.width - 15,
          Math.max(bounds.left + 15, cursorRef.current.x)
        )
        cursorRef.current.y = Math.min(
          bounds.top + bounds.height - 15,
          Math.max(bounds.top + 15, cursorRef.current.y)
        )
      }
    }
    resize()
    window.addEventListener('resize', resize)
    window.visualViewport?.addEventListener('resize', resize)
    window.visualViewport?.addEventListener('scroll', resize)

    const updateSnapshot = () => {
      setSnapshot({
        time: Math.max(0, Math.ceil(timeRef.current)),
        energy: Math.max(0, Math.round(energyRef.current)),
        level: levelRef.current,
        combo: comboRef.current,
        hits: hitsRef.current,
        shots: shotsRef.current,
        remaining: remainingFacts.current.length,
      })
    }

    const spawnTarget = (time: number) => {
      if (
        !remainingFacts.current.length ||
        targetsRef.current.length >= 3 + levelRef.current
      )
        return
      const fact =
        remainingFacts.current[
          Math.floor(Math.random() * remainingFacts.current.length)
        ]
      const side = (['left', 'right', 'top', 'bottom'] as const)[
        targetCount % 4
      ]
      const { width, height, origin, destination } = targetGeometry(
        side,
        targetCount
      )
      targetsRef.current.push({
        id: id++,
        fact,
        x: origin.x,
        y: origin.y,
        origin,
        destination,
        width,
        height,
        progress: 0,
        speed:
          (reducedMotion ? 0.00011 : 0.00023) *
          (1 + levelRef.current * 0.1) *
          (0.85 + Math.random() * 0.3),
        rotation: (Math.random() - 0.5) * 0.1,
        side,
      })
      targetCount++
      lastSpawn = time
    }

    const explode = (x: number, y: number, color: string, amount = 22) => {
      if (reducedMotion) return
      for (let index = 0; index < amount; index++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 1 + Math.random() * 4
        particles.push({
          id: id++,
          x,
          y,
          velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
          radius: 1 + Math.random() * 3,
          color: index % 3 ? color : '#ffffff',
          life: 1,
        })
      }
    }

    const fire = (point: Point) => {
      const now = performance.now()
      if (now - lastShotRef.current < 190 || finishedRef.current) return
      lastShotRef.current = now
      shotsRef.current += 1
      const center = centerOfScreen()
      const candidates = targetsRef.current
        .map((target) => ({
          target,
          distance: distance(point, { x: target.x, y: target.y }),
        }))
        .filter(({ target }) => {
          const scale = Math.min(1, target.progress * 8)
          const angle = -target.rotation * Math.sin(target.progress * 7)
          if (scale < 0.1) return false
          const dx = (point.x - target.x) / scale
          const dy = (point.y - target.y) / scale
          const localX = dx * Math.cos(angle) - dy * Math.sin(angle)
          const localY = dx * Math.sin(angle) + dy * Math.cos(angle)
          return (
            Math.abs(localX) <= target.width / 2 + 10 &&
            Math.abs(localY) <= target.height / 2 + 10
          )
        })
        .sort((a, b) => a.distance - b.distance)
      const hit = candidates[0]?.target
      const beamTarget = hit ? { x: hit.x, y: hit.y } : point
      beams.push({
        id: id++,
        x: center.x,
        y: center.y + 35,
        target: beamTarget,
        color: hit ? hit.fact.color : '#8ab4f8',
        life: 1,
      })
      if (hit) {
        targetsRef.current = targetsRef.current.filter(
          (target) => target.id !== hit.id
        )
        remainingFacts.current = remainingFacts.current.filter(
          (fact) => fact.id !== hit.fact.id
        )
        hitsRef.current += 1
        comboRef.current += 1
        const comboBonus = Math.min(comboRef.current - 1, 8) * 15
        const precisionBonus = candidates[0].distance < 25 ? 50 : 0
        const earned = hit.fact.points + comboBonus + precisionBonus
        scoreRef.current += earned
        setScore(scoreRef.current)
        setDiscovered((facts) => [...facts, hit.fact])
        setMessage(
          comboRef.current >= 4
            ? `${comboRef.current} hits in a row. That’s a pattern worth automating.`
            : precisionBonus
            ? 'Precision hit. A clean +50 bonus.'
            : `${hit.fact.title} recovered.`
        )
        floatTexts.push({
          id: id++,
          x: hit.x,
          y: hit.y - hit.height / 2 - 8,
          text: `+${earned}${precisionBonus ? ' PRECISION' : ''}`,
          color: hit.fact.color,
          life: 1,
        })
        explode(hit.x, hit.y, hit.fact.color, 28)
        const nextLevel = Math.min(5, 1 + Math.floor(hitsRef.current / 4))
        if (nextLevel !== levelRef.current) {
          levelRef.current = nextLevel
          setMessage(
            `Level ${nextLevel}. More signals, less time. Stay curious.`
          )
        }
        if (!remainingFacts.current.length) finishGameRef.current('complete')
      } else {
        comboRef.current = 0
        floatTexts.push({
          id: id++,
          x: point.x,
          y: point.y - 10,
          text: 'MISS',
          color: '#8795ae',
          life: 0.8,
        })
        if (!reducedMotion) explode(point.x, point.y, '#7890b9', 7)
      }
      updateSnapshot()
    }

    const handlePointerMove = (event: PointerEvent) => {
      cursorRef.current = { x: event.clientX, y: event.clientY }
    }
    const handlePointerDown = (event: PointerEvent) => {
      event.preventDefault()
      cursorRef.current = { x: event.clientX, y: event.clientY }
      fire(cursorRef.current)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest(
          'button, a, input, textarea, select, [role=dialog]'
        )
      )
        return
      if (event.code === 'Space' && !event.repeat) {
        event.preventDefault()
        fire(cursorRef.current)
      }
      const movement = 30
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        cursorRef.current.x = Math.max(15, cursorRef.current.x - movement)
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        cursorRef.current.x = Math.min(
          bounds.left + bounds.width - 15,
          cursorRef.current.x + movement
        )
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault()
        cursorRef.current.y = Math.max(15, cursorRef.current.y - movement)
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        cursorRef.current.y = Math.min(
          bounds.top + bounds.height - 15,
          cursorRef.current.y + movement
        )
      }
    }
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)

    const drawTarget = (target: Target) => {
      const { fact, width, height } = target
      const scale = Math.min(1, target.progress * 8)
      context.save()
      context.translate(target.x, target.y)
      context.rotate(target.rotation * Math.sin(target.progress * 7))
      context.scale(scale, scale)
      context.shadowColor = fact.color
      context.shadowBlur = 16
      context.fillStyle = '#131d30'
      context.strokeStyle = fact.color
      context.lineWidth = 1.4
      const left = -width / 2
      const top = -height / 2
      const radius = 11
      context.beginPath()
      context.moveTo(left + radius, top)
      context.lineTo(left + width - radius, top)
      context.quadraticCurveTo(left + width, top, left + width, top + radius)
      context.lineTo(left + width, top + height - radius)
      context.quadraticCurveTo(
        left + width,
        top + height,
        left + width - radius,
        top + height
      )
      context.lineTo(left + radius, top + height)
      context.quadraticCurveTo(left, top + height, left, top + height - radius)
      context.lineTo(left, top + radius)
      context.quadraticCurveTo(left, top, left + radius, top)
      context.closePath()
      context.fill()
      context.shadowBlur = 0
      context.stroke()
      context.fillStyle = fact.color
      context.font = '600 9px Arial'
      context.textAlign = 'left'
      context.fillText(
        fact.category.toUpperCase(),
        -width / 2 + 12,
        -height / 2 + 18
      )
      context.fillStyle = '#edf2ff'
      context.font = `500 ${width < 150 ? 12 : 14}px Arial`
      const words = fact.title.split(' ')
      const lines: string[] = []
      let line = ''
      words.forEach((word) => {
        if (
          context.measureText(`${line} ${word}`.trim()).width > width - 24 &&
          line
        ) {
          lines.push(line)
          line = word
        } else line = `${line} ${word}`.trim()
      })
      if (line) lines.push(line)
      lines
        .slice(0, 2)
        .forEach((text, index) =>
          context.fillText(text, -width / 2 + 12, -height / 2 + 42 + index * 18)
        )
      context.fillStyle = '#8397ba'
      context.font = '9px monospace'
      context.textAlign = 'right'
      context.fillText(`${fact.points} XP`, width / 2 - 12, height / 2 - 11)
      context.fillStyle = fact.color
      context.beginPath()
      context.arc(-width / 2 + 13, height / 2 - 14, 2.5, 0, Math.PI * 2)
      context.fill()
      context.restore()
    }

    const drawCore = () => {
      const center = centerOfScreen()
      const pulse = reducedMotion ? 0 : Math.sin(performance.now() / 500) * 3
      const coreWidth = Math.min(260, bounds.width * 0.68)
      const coreHeight = 98
      context.save()
      context.translate(center.x, center.y)
      context.strokeStyle = '#8ab4f82b'
      context.lineWidth = 1
      for (const radius of [155 + pulse, 190 + pulse, 228 + pulse]) {
        context.beginPath()
        context.ellipse(0, 0, radius, radius * 0.64, 0, 0, Math.PI * 2)
        context.stroke()
      }
      const left = -coreWidth / 2
      const top = -coreHeight / 2
      const radius = 21
      context.beginPath()
      context.moveTo(left + radius, top)
      context.lineTo(left + coreWidth - radius, top)
      context.quadraticCurveTo(
        left + coreWidth,
        top,
        left + coreWidth,
        top + radius
      )
      context.lineTo(left + coreWidth, top + coreHeight - radius)
      context.quadraticCurveTo(
        left + coreWidth,
        top + coreHeight,
        left + coreWidth - radius,
        top + coreHeight
      )
      context.lineTo(left + radius, top + coreHeight)
      context.quadraticCurveTo(
        left,
        top + coreHeight,
        left,
        top + coreHeight - radius
      )
      context.lineTo(left, top + radius)
      context.quadraticCurveTo(left, top, left + radius, top)
      context.closePath()
      context.fillStyle = '#101c33'
      context.fill()
      context.strokeStyle = '#8ab4f8'
      context.lineWidth = 1.5
      context.stroke()
      context.fillStyle = '#8ab4f8'
      context.font = '600 9px Arial'
      context.textAlign = 'center'
      context.fillText('PROTECT', 0, -26)
      context.fillStyle = '#edf2ff'
      context.font = `500 ${coreWidth < 220 ? 17 : 20}px Arial`
      context.fillText('SABYASACHI', 0, -1)
      context.fillStyle = '#8a9fc1'
      context.font = `${coreWidth < 220 ? 8 : 9}px Arial`
      context.fillText('CURIOSITY IS YOUR WEAPON', 0, 24)
      context.restore()
    }

    const animate = (time: number) => {
      if (!active) return
      const delta = Math.min(time - lastTime, 40)
      lastTime = time
      context.clearRect(0, 0, bounds.width, bounds.height)
      timeRef.current = Math.max(0, (deadline - time) / 1000)
      if (timeRef.current <= 0) {
        finishGameRef.current('time')
        active = false
        return
      }
      if (time - lastSpawn > Math.max(550, 1850 - levelRef.current * 180))
        spawnTarget(time)
      if (time - lastTimeUpdate > 250) {
        updateSnapshot()
        lastTimeUpdate = time
      }
      drawCore()

      for (let index = targetsRef.current.length - 1; index >= 0; index--) {
        const target = targetsRef.current[index]
        target.progress += target.speed * delta
        const progress = Math.min(target.progress, 1)
        target.x =
          target.origin.x + (target.destination.x - target.origin.x) * progress
        target.y =
          target.origin.y + (target.destination.y - target.origin.y) * progress
        if (progress >= 1) {
          targetsRef.current.splice(index, 1)
          energyRef.current -= 10
          comboRef.current = 0
          setMessage('A fact slipped through. Protect the next one.')
          explode(target.x, target.y, '#f28b82', 12)
          if (energyRef.current <= 0) {
            finishGameRef.current('energy')
            active = false
            return
          }
          continue
        }
        drawTarget(target)
      }

      for (let index = particles.length - 1; index >= 0; index--) {
        const particle = particles[index]
        particle.x += (particle.velocity.x * delta) / 16.67
        particle.y += (particle.velocity.y * delta) / 16.67
        particle.velocity.y += (0.1 * delta) / 16.67
        particle.life -= (0.022 * delta) / 16.67
        context.globalAlpha = Math.max(particle.life, 0)
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = particle.color
        context.fill()
        if (particle.life <= 0) particles.splice(index, 1)
      }
      for (let index = beams.length - 1; index >= 0; index--) {
        const beam = beams[index]
        beam.life -= (0.13 * delta) / 16.67
        context.globalAlpha = Math.max(beam.life, 0)
        context.beginPath()
        context.moveTo(beam.x, beam.y)
        context.lineTo(beam.target.x, beam.target.y)
        context.strokeStyle = beam.color
        context.lineWidth = 2.2
        context.stroke()
        context.beginPath()
        context.arc(
          beam.target.x,
          beam.target.y,
          7 + (1 - beam.life) * 9,
          0,
          Math.PI * 2
        )
        context.stroke()
        if (beam.life <= 0) beams.splice(index, 1)
      }
      for (let index = floatTexts.length - 1; index >= 0; index--) {
        const text = floatTexts[index]
        text.y -= (0.35 * delta) / 16.67
        text.life -= (0.013 * delta) / 16.67
        context.globalAlpha = Math.max(text.life, 0)
        context.fillStyle = text.color
        context.font = '600 12px monospace'
        context.textAlign = 'center'
        context.fillText(text.text, text.x, text.y)
        if (text.life <= 0) floatTexts.splice(index, 1)
      }
      context.globalAlpha = 1
      const cursor = cursorRef.current
      context.beginPath()
      context.arc(cursor.x, cursor.y, 13, 0, Math.PI * 2)
      context.strokeStyle = '#edf2ff'
      context.lineWidth = 1.5
      context.stroke()
      context.beginPath()
      context.arc(cursor.x, cursor.y, 3, 0, Math.PI * 2)
      context.fillStyle = '#8ab4f8'
      context.fill()
      context.beginPath()
      context.moveTo(cursor.x - 20, cursor.y)
      context.lineTo(cursor.x - 9, cursor.y)
      context.moveTo(cursor.x + 9, cursor.y)
      context.lineTo(cursor.x + 20, cursor.y)
      context.moveTo(cursor.x, cursor.y - 20)
      context.lineTo(cursor.x, cursor.y - 9)
      context.moveTo(cursor.x, cursor.y + 9)
      context.lineTo(cursor.x, cursor.y + 20)
      context.stroke()
      animationId = requestAnimationFrame(animate)
    }
    animationFrameRef.current = requestAnimationFrame(animate)
    return () => {
      active = false
      cancelAnimationFrame(animationId)
      cancelAnimationFrame(animationFrameRef.current)
      window.removeEventListener('resize', resize)
      window.visualViewport?.removeEventListener('resize', resize)
      window.visualViewport?.removeEventListener('scroll', resize)
      window.removeEventListener('keydown', handleKeyDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      if (process.env.NODE_ENV === 'development') {
        delete (window as unknown as { collectFactsDebug?: unknown })
          .collectFactsDebug
      }
    }
  }, [asteroidActive, started, finished, showLog, closeAsteroid, reducedMotion])

  if (!asteroidActive) return null

  const accuracy = snapshot.shots
    ? Math.round((snapshot.hits / snapshot.shots) * 100)
    : 0
  return (
    <div className={styles.game} data-asteroid-ui>
      <div className={styles.spaceBackground} aria-hidden="true" />
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        aria-label="Collect the Facts game arena. Move your cursor over incoming facts and click or press Space to recover them."
      />
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.asteroidIcon}>✦</span>
          <div>
            <strong>COLLECT THE FACTS</strong>
            <span>PROFILE DEFENSE</span>
          </div>
        </div>
        <div className={styles.score}>
          <span>SCORE</span>
          <strong>{score.toLocaleString()}</strong>
        </div>
        <div className={styles.remaining}>
          <span>FACTS LEFT</span>
          <strong>{snapshot.remaining}</strong>
        </div>
        <div className={styles.timer}>
          <span>TIME</span>
          <strong>{snapshot.time}s</strong>
        </div>
        <button
          type="button"
          className={styles.logButton}
          onClick={() => setShowLog((open) => !open)}
          aria-expanded={showLog}
        >
          <PlaygroundIcon name="book" size={15} /> Discovery log{' '}
          <span>{discovered.length}</span>
        </button>
        <button
          type="button"
          className={styles.restore}
          onClick={closeAsteroid}
        >
          <PlaygroundIcon name="close" size={15} />
          <span>Exit game</span>
          <kbd>Esc</kbd>
        </button>
      </header>
      <div className={styles.statusBar}>
        <div className={styles.level}>
          LEVEL <strong>{snapshot.level}</strong>
        </div>
        <div className={styles.energy}>
          <span>CORE ENERGY</span>
          <div>
            <span style={{ width: `${snapshot.energy}%` }} />
          </div>
          <strong>{snapshot.energy}%</strong>
        </div>
        <div className={styles.combo}>
          {snapshot.combo > 1 ? (
            <>
              <strong>×{snapshot.combo}</strong> STREAK
            </>
          ) : (
            'BUILD A STREAK'
          )}
        </div>
      </div>
      <div className={styles.message} role="status">
        <span className={styles.liveDot} />
        {message}
      </div>
      {!started && !finished && (
        <section
          className={styles.startCard}
          aria-labelledby="collect-facts-title"
        >
          <span className={styles.startKicker}>
            AN INTERACTIVE PROFILE EXPERIMENT
          </span>
          <h1 id="collect-facts-title">
            Defend the signal.
            <br />
            <em>Discover the person.</em>
          </h1>
          <p>
            Facts about Sabyasachi are incoming from every direction. Aim at a
            card and shoot to recover its story before it reaches the core.
          </p>
          <div className={styles.howToPlay}>
            <div>
              <span>01</span>
              <p>
                <b>AIM</b>Move your cursor or finger, or use the arrow keys.
              </p>
            </div>
            <div>
              <span>02</span>
              <p>
                <b>SHOOT</b>Click, tap, or press Space to recover it.
              </p>
            </div>
            <div>
              <span>03</span>
              <p>
                <b>DISCOVER</b>Every hit unlocks a real fact in your log.
              </p>
            </div>
          </div>
          <button
            type="button"
            className={styles.startButton}
            onClick={startGame}
            autoFocus
          >
            <PlaygroundIcon name="play" size={17} /> Start the run{' '}
            <kbd>60 seconds</kbd>
          </button>
          <span className={styles.startNote}>
            16 facts · 5 levels · zero actual data harmed
          </span>
        </section>
      )}
      {finished && (
        <section className={styles.startCard} aria-labelledby="result-title">
          <span className={styles.startKicker}>RUN COMPLETE</span>
          <h1 id="result-title">
            {isComplete ? 'Profile recovered.' : 'A curious effort.'}
          </h1>
          <p>{message}</p>
          <div className={styles.results}>
            <div>
              <strong>{score.toLocaleString()}</strong>
              <span>POINTS</span>
            </div>
            <div>
              <strong>{accuracy}%</strong>
              <span>ACCURACY</span>
            </div>
            <div>
              <strong>
                {discovered.length}/{profileFacts.length}
              </strong>
              <span>FACTS FOUND</span>
            </div>
          </div>
          <div className={styles.resultActions}>
            <button
              type="button"
              className={styles.startButton}
              onClick={restart}
            >
              <PlaygroundIcon name="reset" size={17} /> Play again
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => setShowLog(true)}
            >
              <PlaygroundIcon name="book" size={16} /> Read my discoveries
            </button>
          </div>
          <button
            type="button"
            className={styles.exitText}
            onClick={closeAsteroid}
          >
            Back to the portfolio <PlaygroundIcon name="arrow" size={14} />
          </button>
        </section>
      )}
      {started && (
        <div className={styles.instructions}>
          <span>
            <b>Move / arrow keys</b> aim at facts
          </span>
          <span>
            <b>Click / tap / Space</b> shoot
          </span>
          <span>
            <b>Esc</b> exit and restore
          </span>
        </div>
      )}
      {showLog && (
        <div
          className={styles.logOverlay}
          onMouseDown={(event) =>
            event.target === event.currentTarget && setShowLog(false)
          }
        >
          <section
            ref={logRef}
            className={styles.discoveryLog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="discovery-title"
          >
            <div className={styles.logHeader}>
              <div>
                <span>RECOVERED FRAGMENTS</span>
                <h2 id="discovery-title">Your discovery log</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                aria-label="Close discovery log"
                autoFocus
              >
                <PlaygroundIcon name="close" size={20} />
              </button>
            </div>
            {discovered.length ? (
              <div className={styles.factList}>
                {discovered.map((fact, index) => (
                  <article key={fact.id}>
                    <span className={styles.factIndex}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <span style={{ color: fact.color }}>{fact.category}</span>
                      <h3>{fact.title}</h3>
                      <p>{fact.detail}</p>
                    </div>
                    <strong>+{fact.points}</strong>
                  </article>
                ))}
              </div>
            ) : (
              <div className={styles.emptyLog}>
                <PlaygroundIcon name="search" size={28} />
                <h3>Nothing recovered yet.</h3>
                <p>Shoot an incoming fact to reveal its story here.</p>
              </div>
            )}
            <div className={styles.logFooter}>
              <span>
                {discovered.length} of {profileFacts.length} fragments recovered
              </span>
              <button type="button" onClick={() => setShowLog(false)}>
                Back to the arena <PlaygroundIcon name="arrow" size={14} />
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
