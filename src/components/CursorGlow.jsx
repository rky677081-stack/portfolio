import { useEffect, useRef } from 'react'
import './CursorGlow.css'

function CursorGlow() {
  const glowRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (reduceMotion || coarsePointer) return

    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 2
    let ringX = targetX
    let ringY = targetY
    let frame = 0

    const animate = () => {
      const dx = targetX - ringX
      const dy = targetY - ringY
      ringX += dx * 0.18
      ringY += dy * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        frame = requestAnimationFrame(animate)
      } else {
        frame = 0
      }
    }

    const handleMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      if (glowRef.current) {
        glowRef.current.style.transform =
          `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      }

      const interactive = event.target.closest(
        'a, button, input, textarea, [role="button"], .project-card, .certification-card'
      )
      ringRef.current?.classList.toggle('is-hovering', Boolean(interactive))

      if (!frame) {
        frame = requestAnimationFrame(animate)
      }
    }

    window.addEventListener('mousemove', handleMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="cursor-layer" aria-hidden="true">
      <div className="cursor-glow" ref={glowRef} />
      <div className="cursor-ring" ref={ringRef} />
    </div>
  )
}

export default CursorGlow
