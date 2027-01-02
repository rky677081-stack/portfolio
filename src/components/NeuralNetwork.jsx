import { useEffect, useRef } from 'react'

/**
 * Customize the AI Neural Network background here.
 */
export const NETWORK_CONFIG = {
  density: {
    desktop: 54, // >= 1024px
    tablet: 38,  // 768px - 1023px
    mobile: 22,  // < 768px
  },
  maxLinkDist: {
    desktop: 130,
    mobile: 95,
  },
  mouseLinkDist: 165,
  speed: 0.36,
  colors: {
    blue: '0, 191, 255',    // #00BFFF Electric Blue
    cyan: '0, 255, 255',    // #00FFFF Cyan
    purple: '138, 43, 226', // #8A2BE2 Neon Purple
  },
}

function getTargetCount(width) {
  if (width >= 1024) return NETWORK_CONFIG.density.desktop
  if (width >= 768) return NETWORK_CONFIG.density.tablet
  return NETWORK_CONFIG.density.mobile
}

const NETWORK_THEME_PALETTES = {
  orange: ['255, 159, 67', '255, 208, 138', '255, 107, 53'],
  cyan: ['0, 191, 255', '0, 255, 255', '138, 43, 226'],
  purple: ['168, 85, 247', '240, 171, 252', '126, 34, 206'],
  emerald: ['16, 185, 129', '110, 231, 183', '45, 212, 191'],
  netflix: ['229, 9, 20', '255, 77, 87', '178, 7, 16'],
}

function NeuralNetwork({ theme = 'orange' }) {
  const canvasRef = useRef(null)
  const paletteRef = useRef(NETWORK_THEME_PALETTES[theme] ?? NETWORK_THEME_PALETTES.orange)

  useEffect(() => {
    paletteRef.current = NETWORK_THEME_PALETTES[theme] ?? NETWORK_THEME_PALETTES.orange
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches

    let width = 0
    let height = 0
    let particles = []
    let frame = 0
    let paused = false
    const mouse = { x: -9999, y: -9999, active: false }

    const createParticles = (count) => {
      particles = Array.from({ length: count }, (_, i) => {
        const depth = 0.45 + Math.random() * 0.75
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * NETWORK_CONFIG.speed * depth,
          vy: (Math.random() - 0.5) * NETWORK_CONFIG.speed * depth,
          radius: 1.1 + depth * 1.4,
          depth,
          colorSlot: i % 3,
        }
      })
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createParticles(getTargetCount(width))
    }

    const handleMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
    }

    const handleLeave = () => {
      mouse.active = false
    }

    const handleVisibility = () => {
      paused = document.hidden
      if (!paused && !reducedMotion) {
        frame = requestAnimationFrame(render)
      }
    }

    const render = () => {
      if (paused) return
      ctx.clearRect(0, 0, width, height)

      const linkDist =
        width < 768 ? NETWORK_CONFIG.maxLinkDist.mobile : NETWORK_CONFIG.maxLinkDist.desktop
      const linkDistSq = linkDist * linkDist
      const mouseDist = NETWORK_CONFIG.mouseLinkDist
      const mouseDistSq = mouseDist * mouseDist

      // Move particles
      if (!reducedMotion) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          p.x += p.vx
          p.y += p.vy
          if (p.x < -16) p.x = width + 16
          else if (p.x > width + 16) p.x = -16
          if (p.y < -16) p.y = height + 16
          else if (p.y > height + 16) p.y = -16
        }
      }

      // Fast connection lines with additive glow blending
      const activePalette = paletteRef.current
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineWidth = 1.15
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        const aRgb = activePalette[a.colorSlot]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dSq = dx * dx + dy * dy
          if (dSq < linkDistSq) {
            const alpha = (1 - Math.sqrt(dSq) / linkDist) * 0.42
            ctx.strokeStyle = `rgba(${aRgb}, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        if (finePointer && mouse.active) {
          const mdx = a.x - mouse.x
          const mdy = a.y - mouse.y
          const mdSq = mdx * mdx + mdy * mdy
          if (mdSq < mouseDistSq) {
            const alpha = (1 - Math.sqrt(mdSq) / mouseDist) * 0.78
            ctx.strokeStyle = `rgba(${aRgb}, ${alpha.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      // Bright glowing 3-layer particles (wide aura + vibrant glow + white-hot core)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const pRgb = activePalette[p.colorSlot]
        ctx.fillStyle = `rgba(${pRgb}, 0.24)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 3.8, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(${pRgb}, 0.62)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 1.75, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 0.78, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalCompositeOperation = 'source-over'

      if (!reducedMotion) {
        frame = requestAnimationFrame(render)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)
    if (finePointer && !reducedMotion) {
      window.addEventListener('pointermove', handleMove, { passive: true })
      window.addEventListener('pointerleave', handleLeave)
    }

    render()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerleave', handleLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return <canvas className="bg-neural-canvas" ref={canvasRef} />
}

export default NeuralNetwork
