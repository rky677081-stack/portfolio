import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import GLOBE from 'vanta/dist/vanta.globe.min.js'
import './Background.css'

const createGlobe = GLOBE.default ?? GLOBE

const codeWords = [
  'const', 'useState()', '=>', 'React', '</div>', 'npm run build',
  'async', 'await', 'function', 'git push', 'export default', 'import',
  'Select *', 'API', 'Array.map()', '{ }', 'return', '&&', 'useEffect()',
  'CSS', 'JSON', 'www.ravi.dev', '</>', 'Node.js', 'REST', 'if (x)',
]

const vantaThemes = {
  orange: {
    color: 0xffb36b,
    color2: 0xff8c42,
    backgroundColor: 0x120d0a,
  },
  blue: {
    color: 0x38bdf8,
    color2: 0x2f6fed,
    backgroundColor: 0x0a192f,
  },
}

function Background({ theme = 'orange' }) {
  const vantaRef = useRef(null)
  const codeRef = useRef(null)

  useEffect(() => {
    const el = vantaRef.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const palette = vantaThemes[theme] ?? vantaThemes.orange

    const effect = createGlobe({
      el,
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 1,
      ...palette,
      size: 1.4,
    })

    return () => {
      effect.destroy()
    }
  }, [theme])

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
      <div className="bg-vanta" ref={vantaRef} />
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
