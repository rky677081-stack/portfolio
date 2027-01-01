import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import NeuralNetwork from './NeuralNetwork'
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

function Background({ theme = 'orange' }) {
  const [webglReady, setWebglReady] = useState(false)

  useEffect(() => {
    setWebglReady(hasWebGL())
  }, [])

  const handleDnaError = useCallback(() => {
    setWebglReady(false)
  }, [])

  return (
    <div className="bg-layer" aria-hidden="true">
      <NeuralNetwork theme={theme} />
      {webglReady && (
        <Suspense fallback={null}>
          <DnaScene theme={theme} onError={handleDnaError} />
        </Suspense>
      )}
      <div className="bg-gradient-glow" />
      <div className="bg-grid-overlay" />
      <div className="bg-neural-overlay" />
    </div>
  )
}

export default Background
