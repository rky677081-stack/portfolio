import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Customize the center hero 3D DNA double helix here.
 */
export const DNA_CONFIG = {
  scale: {
    desktop: 1.0,
    mobile: 0.72,
  },
  height: 12.8,
  radius: 1.85,
  turns: 2.6,
  rungCount: {
    desktop: 30,
    mobile: 18,
  },
  helixParticles: {
    desktop: 620,
    mobile: 240,
  },
  rotationSpeed: 0.28,
  floatSpeed: 0.75,
  floatAmplitude: 0.34,
  colors: {
    blue: 0x00bfff,    // Electric Blue
    cyan: 0x00ffff,    // Cyan
    purple: 0x8a2be2,  // Neon Purple
    violet: 0x9d4edd,  // Electric Violet
    highlight: 0xeffaff,
  },
}

function createGlowSpriteTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.28, 'rgba(210, 248, 255, 0.78)')
  grad.addColorStop(0.62, 'rgba(80, 170, 255, 0.2)')
  grad.addColorStop(1, 'rgba(5, 5, 16, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(canvas)
}

function DnaScene({ onError }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      onError?.()
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const getSize = () => ({
      width: container.clientWidth || window.innerWidth,
      height: container.clientHeight || window.innerHeight,
    })

    let { width, height } = getSize()
    const isMobile = width < 768
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.5)

    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100)
    camera.position.set(0, 0.2, isMobile ? 14.5 : 12.2)

    // Lighting rig
    scene.add(new THREE.AmbientLight(0x283a68, 0.85))

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(-4, 7, 6)
    scene.add(keyLight)

    const blueLight = new THREE.PointLight(DNA_CONFIG.colors.blue, 2.8, 24)
    blueLight.position.set(4, 3, 5)
    scene.add(blueLight)

    const purpleLight = new THREE.PointLight(DNA_CONFIG.colors.purple, 3.0, 24)
    purpleLight.position.set(-3, -3, -2)
    scene.add(purpleLight)

    const spriteTex = createGlowSpriteTexture()

    // Centered Hero 3D DNA Double Helix
    const dnaGroup = new THREE.Group()
    const positionDna = (w) => {
      const mobile = w < 768
      dnaGroup.position.set(0, 0.05, -0.6)
      dnaGroup.scale.setScalar(mobile ? DNA_CONFIG.scale.mobile : DNA_CONFIG.scale.desktop)
    }
    positionDna(width)
    dnaGroup.rotation.z = -0.32
    dnaGroup.rotation.x = 0.12
    scene.add(dnaGroup)

    const rungCount = isMobile ? DNA_CONFIG.rungCount.mobile : DNA_CONFIG.rungCount.desktop
    const curvePoints = 120
    const pointsA = []
    const pointsB = []

    for (let i = 0; i <= curvePoints; i++) {
      const t = i / curvePoints - 0.5
      const angle = t * Math.PI * 2 * DNA_CONFIG.turns
      const y = t * DNA_CONFIG.height
      pointsA.push(new THREE.Vector3(Math.cos(angle) * DNA_CONFIG.radius, y, Math.sin(angle) * DNA_CONFIG.radius))
      pointsB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * DNA_CONFIG.radius, y, Math.sin(angle + Math.PI) * DNA_CONFIG.radius))
    }

    const curveA = new THREE.CatmullRomCurve3(pointsA)
    const curveB = new THREE.CatmullRomCurve3(pointsB)

    // Soft glowing backbone tubes
    const tubeMatA = new THREE.MeshStandardMaterial({
      color: DNA_CONFIG.colors.blue,
      emissive: 0x0077cc,
      emissiveIntensity: 0.72,
      metalness: 0.55,
      roughness: 0.25,
      transparent: true,
      opacity: 0.56,
    })
    const tubeMatB = new THREE.MeshStandardMaterial({
      color: DNA_CONFIG.colors.purple,
      emissive: 0x5c18a8,
      emissiveIntensity: 0.75,
      metalness: 0.55,
      roughness: 0.25,
      transparent: true,
      opacity: 0.56,
    })

    dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, isMobile ? 80 : 128, 0.055, 8, false), tubeMatA))
    dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, isMobile ? 80 : 128, 0.055, 8, false), tubeMatB))

    // Glowing base-pair rungs & instanced atom spheres
    const rungPositions = new Float32Array(rungCount * 2 * 3)
    const rungColors = new Float32Array(rungCount * 2 * 3)
    const cCyan = new THREE.Color(DNA_CONFIG.colors.cyan)
    const cBlue = new THREE.Color(DNA_CONFIG.colors.blue)
    const cPurple = new THREE.Color(DNA_CONFIG.colors.purple)
    const cViolet = new THREE.Color(DNA_CONFIG.colors.violet)
    const cHighlight = new THREE.Color(DNA_CONFIG.colors.highlight)

    const atomGeo = new THREE.SphereGeometry(0.105, 10, 10)
    const atomMat = new THREE.MeshStandardMaterial({
      color: DNA_CONFIG.colors.highlight,
      emissive: DNA_CONFIG.colors.blue,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.82,
    })
    const atomInstanced = new THREE.InstancedMesh(atomGeo, atomMat, rungCount * 2)
    const dummy = new THREE.Object3D()

    for (let i = 0; i < rungCount; i++) {
      const u = (i + 0.5) / rungCount
      const pA = curveA.getPointAt(u)
      const pB = curveB.getPointAt(u)

      const baseIdx = i * 6
      rungPositions[baseIdx] = pA.x
      rungPositions[baseIdx + 1] = pA.y
      rungPositions[baseIdx + 2] = pA.z
      rungPositions[baseIdx + 3] = pB.x
      rungPositions[baseIdx + 4] = pB.y
      rungPositions[baseIdx + 5] = pB.z

      const colA = i % 2 === 0 ? cCyan : cBlue
      const colB = i % 2 === 0 ? cPurple : cViolet
      rungColors[baseIdx] = colA.r
      rungColors[baseIdx + 1] = colA.g
      rungColors[baseIdx + 2] = colA.b
      rungColors[baseIdx + 3] = colB.r
      rungColors[baseIdx + 4] = colB.g
      rungColors[baseIdx + 5] = colB.b

      dummy.position.copy(pA)
      dummy.scale.setScalar(i % 3 === 0 ? 1.2 : 0.9)
      dummy.updateMatrix()
      atomInstanced.setMatrixAt(i * 2, dummy.matrix)
      atomInstanced.setColorAt(i * 2, colA)

      dummy.position.copy(pB)
      dummy.scale.setScalar(i % 3 === 0 ? 1.2 : 0.9)
      dummy.updateMatrix()
      atomInstanced.setMatrixAt(i * 2 + 1, dummy.matrix)
      atomInstanced.setColorAt(i * 2 + 1, colB)
    }

    atomInstanced.instanceMatrix.needsUpdate = true
    if (atomInstanced.instanceColor) atomInstanced.instanceColor.needsUpdate = true
    dnaGroup.add(atomInstanced)

    const rungGeo = new THREE.BufferGeometry()
    rungGeo.setAttribute('position', new THREE.BufferAttribute(rungPositions, 3))
    rungGeo.setAttribute('color', new THREE.BufferAttribute(rungColors, 3))
    const rungMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    })
    dnaGroup.add(new THREE.LineSegments(rungGeo, rungMat))

    // Glowing particle cloud hugging the strands
    const particleCount = isMobile
      ? DNA_CONFIG.helixParticles.mobile
      : DNA_CONFIG.helixParticles.desktop
    const hpPos = new Float32Array(particleCount * 3)
    const hpCol = new Float32Array(particleCount * 3)
    const palette = [cBlue, cCyan, cPurple, cViolet, cHighlight]

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random()
      const base = i % 2 === 0 ? curveA.getPointAt(u) : curveB.getPointAt(u)
      const spread = 0.44
      hpPos[i * 3] = base.x + (Math.random() - 0.5) * spread
      hpPos[i * 3 + 1] = base.y + (Math.random() - 0.5) * spread
      hpPos[i * 3 + 2] = base.z + (Math.random() - 0.5) * spread

      const col = palette[i % palette.length]
      hpCol[i * 3] = col.r
      hpCol[i * 3 + 1] = col.g
      hpCol[i * 3 + 2] = col.b
    }

    const hpGeo = new THREE.BufferGeometry()
    hpGeo.setAttribute('position', new THREE.BufferAttribute(hpPos, 3))
    hpGeo.setAttribute('color', new THREE.BufferAttribute(hpCol, 3))
    const hpMat = new THREE.PointsMaterial({
      size: isMobile ? 0.16 : 0.18,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    dnaGroup.add(new THREE.Points(hpGeo, hpMat))

    // Travelling glowing light pulses
    const pulses = [
      { curve: curveA, offset: 0.0, speed: 0.11, color: DNA_CONFIG.colors.cyan },
      { curve: curveA, offset: 0.5, speed: 0.11, color: DNA_CONFIG.colors.highlight },
      { curve: curveB, offset: 0.25, speed: 0.095, color: DNA_CONFIG.colors.purple },
      { curve: curveB, offset: 0.75, speed: 0.095, color: DNA_CONFIG.colors.blue },
    ].map(({ curve, offset, speed, color }) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: spriteTex,
          color,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
      sprite.scale.setScalar(0.85)
      dnaGroup.add(sprite)
      return { curve, offset, speed, sprite }
    })

    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0
    let paused = false
    let frame = 0
    let elapsed = 0
    const clock = new THREE.Clock()

    const handleMove = (event) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const handleVisibility = () => {
      paused = document.hidden
      if (!paused && !reducedMotion) {
        clock.getDelta()
        frame = requestAnimationFrame(animate)
      }
    }

    const handleResize = () => {
      const next = getSize()
      width = next.width
      height = next.height
      const mobile = width < 768
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.0 : 1.5))
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      positionDna(width)
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)
    document.addEventListener('visibilitychange', handleVisibility)
    if (!reducedMotion) {
      window.addEventListener('pointermove', handleMove, { passive: true })
    }

    const animate = () => {
      if (paused) return
      const delta = Math.min(clock.getDelta(), 0.05)

      if (!reducedMotion) {
        elapsed += delta
        mouseX += (targetMouseX - mouseX) * 0.045
        mouseY += (targetMouseY - mouseY) * 0.045

        const scrollRot = (window.scrollY || 0) * 0.0012
        dnaGroup.rotation.y = elapsed * DNA_CONFIG.rotationSpeed + scrollRot + mouseX * 0.25
        dnaGroup.rotation.x = 0.12 - mouseY * 0.14
        dnaGroup.position.y = 0.05 + Math.sin(elapsed * DNA_CONFIG.floatSpeed) * DNA_CONFIG.floatAmplitude

        pulses.forEach((p) => {
          const u = (elapsed * p.speed + p.offset) % 1
          p.sprite.position.copy(p.curve.getPointAt(u))
        })
      }

      camera.position.x = mouseX * 0.5
      camera.position.y = 0.2 - mouseY * 0.35
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
      if (!reducedMotion) {
        frame = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('visibilitychange', handleVisibility)

      spriteTex.dispose()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose())
          else obj.material.dispose()
        }
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [onError])

  return <div className="hero-dna-canvas" ref={containerRef} />
}

export default DnaScene
