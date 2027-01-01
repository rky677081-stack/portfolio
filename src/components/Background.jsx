import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import './Background.css'

const DnaScene = lazy(() => import('./DnaScene'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

function DnaFallback() {
  return (
    <div className="bg-dna-fallback" aria-hidden="true">
      <svg
        className="bg-dna-svg"
        viewBox="0 0 360 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M90 0 C270 120, 270 240, 90 360 C-90 480, 270 600, 90 720"
          stroke="#00bfff"
          strokeWidth="3"
          strokeOpacity="0.7"
        />
        <path
          d="M270 0 C90 120, 90 240, 270 360 C450 480, 90 600, 270 720"
          stroke="#8a2be2"
          strokeWidth="3"
          strokeOpacity="0.7"
        />
        <line x1="120" y1="90" x2="240" y2="90" stroke="#00ffff" strokeOpacity="0.55" strokeWidth="2" />
        <line x1="100" y1="180" x2="260" y2="180" stroke="#8a2be2" strokeOpacity="0.55" strokeWidth="2" />
        <line x1="120" y1="270" x2="240" y2="270" stroke="#00bfff" strokeOpacity="0.55" strokeWidth="2" />
        <line x1="115" y1="450" x2="245" y2="450" stroke="#00ffff" strokeOpacity="0.55" strokeWidth="2" />
        <line x1="105" y1="540" x2="255" y2="540" stroke="#8a2be2" strokeOpacity="0.55" strokeWidth="2" />
        <line x1="125" y1="630" x2="235" y2="630" stroke="#00bfff" strokeOpacity="0.55" strokeWidth="2" />
      </svg>
    </div>
  )
}

function Background() {
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    setWebglReady(hasWebGL())
  }, [])

  const handleFallback = useCallback(() => {
    setWebglReady(false)
  }, [])

  return (
    <div className="bg-layer bg-dna-layer" aria-hidden="true">
      {webglReady ? (
        <Suspense fallback={<DnaFallback />}>
          <DnaScene onError={handleFallback} />
        </Suspense>
      ) : (
        <DnaFallback />
      )}
      <div className="bg-gradient-glow" />
      <div className="bg-grid-overlay" />
      <div className="bg-shapes">
        <span className="bg-shape bg-shape-1" />
        <span className="bg-shape bg-shape-2" />
        <span className="bg-shape bg-shape-3" />
        <span className="bg-shape bg-shape-4" />
      </div>
      <div className="bg-dna-overlay" />
    </div>
  )
}

export default Background
