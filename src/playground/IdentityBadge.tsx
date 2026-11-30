import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { PlaygroundIcon } from './Icons'
import styles from './IdentityBadge.module.scss'

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

interface BadgeMotion {
  x: number
  y: number
  rotate: number
  tiltX: number
  tiltY: number
}

const initialMotion: BadgeMotion = { x: 0, y: 0, rotate: 0, tiltX: 0, tiltY: 0 }

export const IdentityBadge: React.FC<{ embedded?: boolean }> = ({
  embedded = false,
}) => {
  const stageRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const stringRef = useRef<SVGPathElement>(null)
  const clipRef = useRef<SVGCircleElement>(null)
  const [flipped, setFlipped] = useState(false)
  const [dragging, setDragging] = useState(false)
  const draggedRef = useRef(false)
  const motionRef = useRef<BadgeMotion>({ ...initialMotion })
  const swingTimerRef = useRef<number | null>(null)
  const swingAnimationRef = useRef<(direction: number) => void>(() => undefined)

  useEffect(() => {
    const stage = stageRef.current
    const card = cardRef.current
    const svg = svgRef.current
    const string = stringRef.current
    const clip = clipRef.current
    if (!stage || !card || !svg || !string || !clip) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let pointerId: number | null = null
    let startX = 0
    let startY = 0
    let lastX = 0
    let lastY = 0
    let lastTime = 0
    let velocity = 0
    let target = { ...initialMotion }
    let current = { ...initialMotion }
    let width = 0
    let height = 0

    const updateString = () => {
      const scale = card.offsetWidth / 310
      const endX = current.x * scale + width / 2
      const endY = current.y * scale + height / 2 - card.offsetHeight / 2 + 7
      const bend = current.x * 0.28 + current.rotate * 1.5
      const controlX = (width / 2 + endX) / 2 + bend
      const controlY = Math.max(24, endY * 0.47)
      string.setAttribute(
        'd',
        `M ${width / 2} -8 C ${width / 2 + bend * 0.15} ${
          controlY * 0.4
        }, ${controlX} ${controlY}, ${endX} ${endY}`
      )
      clip.setAttribute('cx', String(endX))
      clip.setAttribute('cy', String(endY))
    }

    const paint = () => {
      frame = 0
      const ease = pointerId === null ? 0.2 : 0.42
      ;(['x', 'y', 'rotate', 'tiltX', 'tiltY'] as const).forEach((key) => {
        current[key] += (target[key] - current[key]) * ease
      })
      motionRef.current = current
      card.style.setProperty('--badge-x', `${current.x.toFixed(2)}px`)
      card.style.setProperty('--badge-y', `${current.y.toFixed(2)}px`)
      card.style.setProperty(
        '--badge-rotate',
        `${current.rotate.toFixed(2)}deg`
      )
      card.style.setProperty('--badge-tilt-x', `${current.tiltX.toFixed(2)}deg`)
      card.style.setProperty('--badge-tilt-y', `${current.tiltY.toFixed(2)}deg`)
      updateString()
      const remaining = (
        ['x', 'y', 'rotate', 'tiltX', 'tiltY'] as const
      ).reduce((sum, key) => sum + Math.abs(target[key] - current[key]), 0)
      if (remaining > 0.025) frame = requestAnimationFrame(paint)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const reset = () => {
      target = { ...initialMotion }
      schedule()
    }
    const measure = () => {
      const rect = stage.getBoundingClientRect()
      width = rect.width
      height = rect.height
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
      updateString()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    measure()

    const onPointerMove = (event: PointerEvent) => {
      if (media.matches) return
      const now = performance.now()
      if (lastTime) {
        const delta = Math.max(8, now - lastTime)
        const instant =
          Math.hypot(event.clientX - lastX, event.clientY - lastY) / delta
        velocity += (Math.min(instant, 2.5) - velocity) * 0.3
      }
      lastX = event.clientX
      lastY = event.clientY
      lastTime = now
      if (pointerId !== null) {
        const dx = event.clientX - startX
        const dy = event.clientY - startY
        if (Math.hypot(dx, dy) > 5) draggedRef.current = true
        if (!draggedRef.current) return
        if (!stage.hasPointerCapture(event.pointerId)) {
          stage.setPointerCapture(event.pointerId)
          setDragging(true)
        }
        target = {
          x: clamp(dx * 0.62, -68, 68),
          y: clamp(dy * 0.42, -45, 45),
          rotate: clamp(dx * 0.15, -18, 18),
          tiltX: clamp(dy * 0.025, -5, 5),
          tiltY: clamp(dx * 0.025, -5, 5),
        }
      } else if (event.pointerType === 'mouse') {
        const rect = stage.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        const energy = 1 + velocity * 1.5
        target = {
          x: x * 18 * energy,
          y: y * 13 * energy,
          rotate: x * 9 * energy,
          tiltX: -y * 7 * energy,
          tiltY: x * 8 * energy,
        }
      }
      schedule()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || pointerId !== null || media.matches) return
      pointerId = event.pointerId
      startX = event.clientX
      startY = event.clientY
      draggedRef.current = false
      setDragging(false)
      schedule()
    }
    const onPointerUp = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return
      if (stage.hasPointerCapture(event.pointerId)) {
        stage.releasePointerCapture(event.pointerId)
      }
      pointerId = null
      setDragging(false)
      reset()
    }
    const onPointerLeave = () => {
      velocity = 0
      if (pointerId === null) reset()
    }
    const onPointerCancel = (event: PointerEvent) => {
      draggedRef.current = false
      onPointerUp(event)
    }
    swingAnimationRef.current = (direction: number) => {
      target = { ...initialMotion, x: direction * 16, rotate: direction * 10 }
      schedule()
      if (swingTimerRef.current !== null)
        window.clearTimeout(swingTimerRef.current)
      swingTimerRef.current = window.setTimeout(() => {
        swingTimerRef.current = null
        reset()
      }, 180)
    }
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerdown', onPointerDown)
    stage.addEventListener('pointerup', onPointerUp)
    stage.addEventListener('pointercancel', onPointerCancel)
    stage.addEventListener('pointerleave', onPointerLeave)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      if (swingTimerRef.current !== null)
        window.clearTimeout(swingTimerRef.current)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('pointerup', onPointerUp)
      stage.removeEventListener('pointercancel', onPointerCancel)
      stage.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [])

  const swing = (direction: number) => swingAnimationRef.current(direction)

  return (
    <section
      ref={stageRef}
      className={`${styles.stage} ${embedded ? styles.embedded : ''} ${
        dragging ? styles.dragging : ''
      }`}
      aria-label="Interactive identity badge"
      id={embedded ? 'identity' : undefined}
    >
      <div className={styles.stageGlow} aria-hidden="true" />
      <svg
        ref={svgRef}
        className={styles.lanyardSvg}
        viewBox="0 0 600 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path ref={stringRef} className={styles.lanyardString} />
        <circle ref={clipRef} className={styles.lanyardClip} r="6" />
      </svg>
      <div ref={cardRef} className={styles.badgeMotion} data-badge-motion>
        <div className={`${styles.badgeWrap} ${flipped ? styles.flipped : ''}`}>
          <button
            type="button"
            className={styles.badge}
            onClick={() => {
              if (draggedRef.current) {
                draggedRef.current = false
                return
              }
              setFlipped((value) => !value)
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault()
                swing(event.key === 'ArrowLeft' ? -1 : 1)
              }
            }}
            aria-pressed={flipped}
            aria-describedby="badge-flip-instructions"
          >
            <span className={styles.front} aria-hidden={flipped}>
              <span className={styles.cardHeader}>
                <span className={styles.brandMark}>SS</span>
                <span>
                  <b>SEAL / ID</b>
                  <small>PERSONAL PORTFOLIO</small>
                </span>
                <span className={styles.statusDot} title="Available online" />
              </span>
              <span className={styles.photoWrap}>
                <Image
                  src="/images/profile.jpg"
                  alt="Sabyasachi Seal"
                  width={180}
                  height={180}
                  priority
                  sizes="(max-width: 320px) 128px, 148px"
                  draggable={false}
                />
                <span className={styles.photoLabel}>VERIFIED HUMAN</span>
              </span>
              <span className={styles.identityName}>Sabyasachi Seal</span>
              <span className={styles.identityRole}>GenAI & ML Engineer</span>
              <span className={styles.company}>Tata Consultancy Services</span>
              <span className={styles.location}>
                Kolkata, India · IST (UTC+5:30)
              </span>
              <span className={styles.cardFooter}>
                <span className={styles.barcode} aria-hidden="true" />
                <span>SS—2002</span>
              </span>
            </span>
            <span className={styles.back} aria-hidden={!flipped}>
              <span className={styles.backKicker}>THE OTHER SIDE</span>
              <span className={styles.backTitle}>
                Builder. Community person.
                <br />
                Curious by default.
              </span>
              <span className={styles.interests}>
                <span>Cloud architecture</span>
                <span>Agentic AI</span>
                <span>Developer communities</span>
                <span>Music production</span>
                <span>Travel & photography</span>
                <span>Open source</span>
              </span>
              <span className={styles.quote}>
                “I like my coffee cold and my code optimised.”
              </span>
              <span className={styles.signature}>Sabyasachi</span>
              <span className={styles.flipHint}>
                There is no correct side. Flip again.
              </span>
            </span>
          </button>
        </div>
      </div>
      <p className={styles.interactionHint} id="badge-flip-instructions">
        <PlaygroundIcon name="sparkles" size={16} />
        {dragging
          ? 'Let go. The lanyard springs back with the card.'
          : flipped
          ? 'One string, two sides. Drag or click to explore.'
          : 'Move to tilt · drag to swing · click to flip.'}
      </p>
    </section>
  )
}
