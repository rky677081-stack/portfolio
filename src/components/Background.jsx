import { useEffect, useRef } from 'react'
import './Background.css'

const codeWords = [
  'const', 'useState()', '=>', 'React', '</div>', 'npm run build',
  'async', 'await', 'function', 'git push', 'export default', 'import',
  'Select *', 'API', 'Array.map()', '{ }', 'return', '&&', 'useEffect()',
  'CSS', 'JSON', 'www.ravi.dev', '</>', 'Node.js', 'REST', 'if (x)',
]

const dnaThemes = {
  orange: {
    primary: [255, 179, 107],
    secondary: [255, 140, 66],
  },
  blue: {
    primary: [56, 189, 248],
    secondary: [47, 111, 237],
  },
}

function rgba(rgb, alpha) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha})`
}

function lerpChannel(current, target, factor) {
  return current + (target - current) * factor
}

function Background({ theme = 'orange' }) {
  const canvasRef = useRef(null)
  const codeRef = useRef(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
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
    let frame = 0
    let phase = 0
    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0

    const initialPalette = dnaThemes[themeRef.current] ?? dnaThemes.orange
    const activePrimary = [...initialPalette.primary]
    const activeSecondary = [...initialPalette.secondary]

    const graphNodes = Array.from({ length: 28 }, (_, i) => ({
      nx: ((i * 37) % 100) / 100,
      ny: ((i * 61 + 17) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00022) || 0.00015,
      vy: ((((i + 2) % 5) - 2) * 0.0002) || -0.00015,
      radius: 1.5 + (i % 3) * 0.7,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handleMove = (event) => {
      targetMouseX = (event.clientX / width - 0.5) * 2
      targetMouseY = (event.clientY / height - 0.5) * 2
    }

    const drawNode = (x, y, radius, rgb, alpha, glowScale = 2.8) => {
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * glowScale)
      glow.addColorStop(0, rgba(rgb, alpha * 0.55))
      glow.addColorStop(1, rgba(rgb, 0))
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(x, y, radius * glowScale, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = rgba(rgb, alpha)
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    const renderFrame = (animate) => {
      const targetPalette = dnaThemes[themeRef.current] ?? dnaThemes.orange
      for (let c = 0; c < 3; c++) {
        activePrimary[c] = lerpChannel(activePrimary[c], targetPalette.primary[c], 0.08)
        activeSecondary[c] = lerpChannel(activeSecondary[c], targetPalette.secondary[c], 0.08)
      }

      if (animate) {
        mouseX += (targetMouseX - mouseX) * 0.05
        mouseY += (targetMouseY - mouseY) * 0.05
        phase += 0.014
      }

      ctx.clearRect(0, 0, width, height)

      // Ambient graph constellation nodes
      const maxLinkDist = Math.min(width, height) * 0.22
      const pts = graphNodes.map((node) => {
        if (animate) {
          node.nx = (node.nx + node.vx + 1) % 1
          node.ny = (node.ny + node.vy + 1) % 1
        }
        return {
          x: node.nx * width + mouseX * 14,
          y: node.ny * height + mouseY * 14,
          radius: node.radius,
        }
      })

      ctx.lineWidth = 0.8
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * 0.14
            ctx.strokeStyle = rgba(activeSecondary, alpha)
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.stroke()
          }
        }
      }

      pts.forEach((pt) => {
        drawNode(pt.x, pt.y, pt.radius, activePrimary, 0.28, 2.2)
      })

      // 3D-projected DNA double helix graph
      const pairCount = width < 640 ? 22 : 32
      const span = Math.hypot(width, height) * 0.92
      const amplitude = Math.min(width, height) * (width < 640 ? 0.13 : 0.115)
      const scrollShift = (window.scrollY || 0) * 0.0018
      const tiltAngle = -0.44 + mouseY * 0.08
      const cosA = Math.cos(tiltAngle)
      const sinA = Math.sin(tiltAngle)
      const centerX = width * 0.52 + mouseX * 26
      const centerY = height * 0.5 + mouseY * 18

      const strandA = []
      const strandB = []
      const rungs = []

      for (let i = 0; i < pairCount; i++) {
        const t = i / (pairCount - 1) - 0.5
        const along = t * span
        const theta = t * Math.PI * 5.2 + phase + scrollShift + mouseX * 0.5

        const offset = Math.sin(theta) * amplitude
        const depth = Math.cos(theta) // -1 (far) .. +1 (near)

        const project = (perpOffset, zDepth) => {
          const scale = 0.86 + zDepth * 0.18
          const x = centerX + along * cosA - perpOffset * scale * sinA
          const y = centerY + along * sinA + perpOffset * scale * cosA
          return { x, y, depth: zDepth, scale }
        }

        const pA = project(offset, depth)
        const pB = project(-offset, -depth)
        strandA.push(pA)
        strandB.push(pB)
        rungs.push({ a: pA, b: pB, index: i })
      }

      // Draw DNA backbone curves
      const drawStrand = (points, rgb) => {
        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i]
          const p2 = points[i + 1]
          const avgDepth = (p1.depth + p2.depth) * 0.5
          const alpha = 0.16 + ((avgDepth + 1) * 0.5) * 0.38
          ctx.strokeStyle = rgba(rgb, alpha)
          ctx.lineWidth = 1.2 + ((avgDepth + 1) * 0.5) * 1.4
          ctx.beginPath()
          ctx.moveTo(p1.x, p1.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.stroke()
        }
      }

      drawStrand(strandA, activePrimary)
      drawStrand(strandB, activeSecondary)

      // Draw base-pair rungs and cross-graph links
      rungs.forEach(({ a, b, index }) => {
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
        const alphaA = 0.14 + ((a.depth + 1) * 0.5) * 0.32
        const alphaB = 0.14 + ((b.depth + 1) * 0.5) * 0.32
        grad.addColorStop(0, rgba(activePrimary, alphaA))
        grad.addColorStop(1, rgba(activeSecondary, alphaB))
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.15
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()

        // Diagonal graph lattice connection every 2nd rung
        if (index + 1 < rungs.length) {
          const next = rungs[index + 1]
          ctx.strokeStyle = rgba(activePrimary, 0.08)
          ctx.lineWidth = 0.75
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(next.b.x, next.b.y)
          ctx.stroke()
        }
      })

      // Depth-sorted DNA nodes so nearer nodes render cleanly on top
      const allNodes = [
        ...strandA.map((p) => ({ ...p, rgb: activePrimary })),
        ...strandB.map((p) => ({ ...p, rgb: activeSecondary })),
      ].sort((n1, n2) => n1.depth - n2.depth)

      allNodes.forEach((node) => {
        const norm = (node.depth + 1) * 0.5
        const radius = 1.8 + norm * 2.6
        const alpha = 0.25 + norm * 0.58
        drawNode(node.x, node.y, radius, node.rgb, alpha, 3.2)
      })

      if (animate) {
        frame = requestAnimationFrame(() => renderFrame(true))
      }
    }

    resize()
    window.addEventListener('resize', resize)
    if (finePointer && !reducedMotion) {
      window.addEventListener('pointermove', handleMove, { passive: true })
    }

    if (reducedMotion) {
      renderFrame(false)
    } else {
      frame = requestAnimationFrame(() => renderFrame(true))
    }

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const codeLayer = codeRef.current
    if (!codeLayer) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let frame = 0

    const handleMove = (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2
      targetY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.06
      currentY += (targetY - currentY) * 0.06
      codeLayer.style.setProperty('--mx', currentX.toFixed(4))
      codeLayer.style.setProperty('--my', currentY.toFixed(4))
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="bg-dna-wrap">
        <canvas className="bg-dna" ref={canvasRef} />
      </div>
      <div className="bg-code" ref={codeRef}>
        {codeWords.map((word, index) => (
          <span
            key={word}
            className="code-word"
            style={{
              '--i': index,
              top: `${(index * 37) % 96}%`,
              left: `${(index * 53) % 92}%`,
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Background
