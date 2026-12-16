import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import GLOBE from 'vanta/dist/vanta.globe.min.js'
import './Background.css'

const createGlobe = GLOBE.default ?? GLOBE

function Background() {
  const layerRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const effect = createGlobe({
      el: layer,
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200,
      minWidth: 200,
      scale: 1,
      scaleMobile: 1,
      color: 0x64ffda,
      color2: 0x2f6fed,
      backgroundColor: 0x0a192f,
      size: 1.4,
    })

    return () => {
      effect.destroy()
    }
  }, [])

  return <div className="bg-layer bg-vanta" ref={layerRef} aria-hidden="true" />
}

export default Background
