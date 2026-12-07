import { useEffect, useRef } from 'react'
import './Background.css'

const codeWords = [
  'const', 'useState()', '=>', 'React', '</div>', 'npm run build',
  'async', 'await', 'function', 'git push', 'export default', 'import',
  'Select *', 'API', 'Array.map()', '{ }', 'return', '&&', 'useEffect()',
  'CSS', 'JSON', 'www.ravi.dev', '</>', 'Node.js', 'REST', 'if (x)',
]

function Background() {
  const layerRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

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
      layer.style.setProperty('--mx', currentX.toFixed(4))
      layer.style.setProperty('--my', currentY.toFixed(4))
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
    <div className="bg-layer" ref={layerRef} aria-hidden="true">
      <div className="bg-parallax bg-parallax-far">
        <div className="bg-blob bg-blob-1" />
      </div>
      <div className="bg-parallax bg-parallax-mid">
        <div className="bg-blob bg-blob-2" />
      </div>
      <div className="bg-parallax bg-parallax-near">
        <div className="bg-blob bg-blob-3" />
      </div>
      <div className="bg-grid" />
      <div className="bg-code" aria-hidden="true">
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
