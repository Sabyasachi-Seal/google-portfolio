import { useEffect, useRef } from 'react'
import styles from './PointerTilt.module.scss'

interface PointerTiltProps {
  children: React.ReactNode
  className?: string
  strength?: number
}

/** Progressive pointer enhancement; never hides or changes the actual content. */
export const PointerTilt: React.FC<PointerTiltProps> = ({
  children,
  className = '',
  strength = 2,
}) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches || !window.matchMedia('(hover: hover)').matches) return

    let frame = 0
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    const paint = () => {
      frame = 0
      currentX += (targetX - currentX) * 0.16
      currentY += (targetY - currentY) * 0.16
      element.style.setProperty('--pointer-x', `${currentX.toFixed(2)}deg`)
      element.style.setProperty('--pointer-y', `${currentY.toFixed(2)}deg`)
      if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > 0.02) {
        frame = requestAnimationFrame(paint)
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      targetX = x * strength * 2
      targetY = -y * strength * 2
      element.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`)
      element.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`)
      schedule()
    }
    const reset = () => {
      targetX = 0
      targetY = 0
      schedule()
    }
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', reset)
    element.addEventListener('blur', reset)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', reset)
      element.removeEventListener('blur', reset)
    }
  }, [strength])

  return (
    <div ref={ref} className={`${styles.tilt} ${className}`}>
      {children}
    </div>
  )
}
