import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createGlowSpriteTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)')
  grad.addColorStop(0.28, 'rgba(210, 248, 255, 0.8)')
  grad.addColorStop(0.62, 'rgba(80, 170, 255, 0.22)')
  grad.addColorStop(1, 'rgba(5, 5, 16, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(canvas)
}

function buildMiniHelix(height, radius, turns, count, colorA, colorB, spriteTex) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const cA = new THREE.Color(colorA)
  const cB = new THREE.Color(colorB)

  for (let i = 0; i < count; i++) {
    const strand = i % 2
    const t = Math.floor(i / 2) / (count / 2) - 0.5
    const angle = t * Math.PI * 2 * turns + strand * Math.PI
    positions[i * 3] = Math.cos(angle) * radius
    positions[i * 3 + 1] = t * height
    positions[i * 3 + 2] = Math.sin(angle) * radius

    const c = strand === 0 ? cA : cB
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const mat = new THREE.PointsMaterial({
    size: 0.14,
    map: spriteTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })

  return new THREE.Points(geo, mat)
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
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      onError?.()
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isMobile = window.innerWidth < 768
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.0 : 1.75)

    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x050510, 1)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x050510)
    scene.fog = new THREE.FogExp2(0x050510, 0.042)

    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0.4, isMobile ? 14.5 : 12.2)

    // Lighting rig
    scene.add(new THREE.AmbientLight(0x1e2c52, 0.9))

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35)
    keyLight.position.set(-4, 7, 6)
    scene.add(keyLight)

    const blueLight = new THREE.PointLight(0x00bfff, 3.2, 26)
    blueLight.position.set(4.5, 3, 5)
    scene.add(blueLight)

    const purpleLight = new THREE.PointLight(0x8a2be2, 3.4, 26)
    purpleLight.position.set(-1.5, -4, -3)
    scene.add(purpleLight)

    const cyanRim = new THREE.PointLight(0x00ffff, 2.2, 20)
    cyanRim.position.set(2.5, 5, -4)
    scene.add(cyanRim)

    const spriteTex = createGlowSpriteTexture()

    // Main DNA Double Helix Group
    const dnaGroup = new THREE.Group()
    const positionDna = () => {
      const mobile = window.innerWidth < 768
      dnaGroup.position.set(mobile ? 0.1 : 2.9, 0.1, mobile ? -1.4 : 0)
      dnaGroup.scale.setScalar(mobile ? 0.78 : 1.0)
    }
    positionDna()
    dnaGroup.rotation.z = -0.34
    dnaGroup.rotation.x = 0.14
    scene.add(dnaGroup)

    const helixHeight = 14.5
    const helixRadius = 2.05
    const turns = 2.65
    const rungCount = isMobile ? 26 : 44
    const curvePoints = 120

    const pointsA = []
    const pointsB = []
    for (let i = 0; i <= curvePoints; i++) {
      const t = i / curvePoints - 0.5
      const angle = t * Math.PI * 2 * turns
      const y = t * helixHeight
      pointsA.push(new THREE.Vector3(Math.cos(angle) * helixRadius, y, Math.sin(angle) * helixRadius))
      pointsB.push(new THREE.Vector3(Math.cos(angle + Math.PI) * helixRadius, y, Math.sin(angle + Math.PI) * helixRadius))
    }

    const curveA = new THREE.CatmullRomCurve3(pointsA)
    const curveB = new THREE.CatmullRomCurve3(pointsB)

    // Translucent glowing backbone tubes
    const tubeMatA = new THREE.MeshStandardMaterial({
      color: 0x00bfff,
      emissive: 0x0077cc,
      emissiveIntensity: 0.75,
      metalness: 0.6,
      roughness: 0.25,
      transparent: true,
      opacity: 0.72,
    })
    const tubeMatB = new THREE.MeshStandardMaterial({
      color: 0x8a2be2,
      emissive: 0x5c18a8,
      emissiveIntensity: 0.78,
      metalness: 0.6,
      roughness: 0.25,
      transparent: true,
      opacity: 0.72,
    })

    dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveA, isMobile ? 90 : 140, 0.065, 8, false), tubeMatA))
    dnaGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curveB, isMobile ? 90 : 140, 0.065, 8, false), tubeMatB))

    // Glowing base-pair rungs with vertex colors
    const rungPositions = new Float32Array(rungCount * 2 * 3)
    const rungColors = new Float32Array(rungCount * 2 * 3)
    const cCyan = new THREE.Color(0x00ffff)
    const cBlue = new THREE.Color(0x00bfff)
    const cPurple = new THREE.Color(0x8a2be2)
    const cViolet = new THREE.Color(0x9d4edd)
    const cWhite = new THREE.Color(0xeffaff)

    const atomGeo = new THREE.SphereGeometry(0.115, 12, 12)
    const atomMat = new THREE.MeshStandardMaterial({
      color: 0xeffaff,
      emissive: 0x00bfff,
      emissiveIntensity: 0.9,
      metalness: 0.4,
      roughness: 0.2,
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
      dummy.scale.setScalar(i % 3 === 0 ? 1.25 : 0.92)
      dummy.updateMatrix()
      atomInstanced.setMatrixAt(i * 2, dummy.matrix)
      atomInstanced.setColorAt(i * 2, colA)

      dummy.position.copy(pB)
      dummy.scale.setScalar(i % 3 === 0 ? 1.25 : 0.92)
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
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
    })
    dnaGroup.add(new THREE.LineSegments(rungGeo, rungMat))

    // Particle nebula cloud hugging the DNA double helix
    const helixParticleCount = isMobile ? 420 : 1200
    const hpPos = new Float32Array(helixParticleCount * 3)
    const hpCol = new Float32Array(helixParticleCount * 3)
    const palette = [cBlue, cCyan, cPurple, cViolet, cWhite]

    for (let i = 0; i < helixParticleCount; i++) {
      const u = Math.random()
      const base = i % 2 === 0 ? curveA.getPointAt(u) : curveB.getPointAt(u)
      const spread = 0.42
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
      size: isMobile ? 0.16 : 0.19,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    dnaGroup.add(new THREE.Points(hpGeo, hpMat))

    // 4 travelling light pulses along both strands
    const pulses = [
      { curve: curveA, offset: 0.0, speed: 0.11, color: 0x00ffff },
      { curve: curveA, offset: 0.5, speed: 0.11, color: 0xeffaff },
      { curve: curveB, offset: 0.25, speed: 0.095, color: 0x8a2be2 },
      { curve: curveB, offset: 0.75, speed: 0.095, color: 0x00bfff },
    ].map(({ curve, offset, speed, color }) => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: spriteTex,
          color,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
      sprite.scale.setScalar(0.95)
      dnaGroup.add(sprite)
      return { curve, offset, speed, sprite }
    })

    // Subtle hexagonal molecular rings encircling the helix
    const rings = []
    ;[
      { y: -3.2, r: 3.1, color: 0x00bfff, speed: 0.0025 },
      { y: 1.2, r: 3.4, color: 0x8a2be2, speed: -0.002 },
      { y: 4.1, r: 2.8, color: 0x00ffff, speed: 0.003 },
    ].forEach(({ y, r, color, speed }) => {
      const ringGeo = new THREE.TorusGeometry(r, 0.015, 6, 6)
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.26,
      })
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.rotation.x = Math.PI / 2
      ring.position.y = y
      dnaGroup.add(ring)
      rings.push({ mesh: ring, speed })
    })

    // Distant mini DNA helices for layered parallax depth
    const miniConfigs = isMobile
      ? [
          { x: -3.4, y: 2.6, z: -8, s: 0.36 },
          { x: 3.8, y: -3.2, z: -9, s: 0.32 },
        ]
      : [
          { x: -5.8, y: 3.4, z: -9, s: 0.38 },
          { x: 7.4, y: -2.8, z: -10, s: 0.35 },
          { x: -2.2, y: -4.2, z: -12, s: 0.28 },
        ]

    const miniHelices = miniConfigs.map((cfg, idx) => {
      const mini = buildMiniHelix(
        10,
        1.5,
        2.0,
        isMobile ? 48 : 80,
        idx % 2 === 0 ? 0x00bfff : 0x00ffff,
        0x8a2be2,
        spriteTex
      )
      mini.position.set(cfg.x, cfg.y, cfg.z)
      mini.scale.setScalar(cfg.s)
      mini.rotation.z = idx % 2 === 0 ? 0.3 : -0.45
      scene.add(mini)
      return mini
    })

    // Ambient floating digital particles
    const ambientCount = isMobile ? 90 : 260
    const ambPos = new Float32Array(ambientCount * 3)
    const ambCol = new Float32Array(ambientCount * 3)
    for (let i = 0; i < ambientCount; i++) {
      ambPos[i * 3] = (Math.random() - 0.5) * 28
      ambPos[i * 3 + 1] = (Math.random() - 0.5) * 20
      ambPos[i * 3 + 2] = (Math.random() - 0.5) * 18 - 4
      const c = palette[i % palette.length]
      ambCol[i * 3] = c.r
      ambCol[i * 3 + 1] = c.g
      ambCol[i * 3 + 2] = c.b
    }
    const ambGeo = new THREE.BufferGeometry()
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3))
    ambGeo.setAttribute('color', new THREE.BufferAttribute(ambCol, 3))
    const ambMat = new THREE.PointsMaterial({
      size: isMobile ? 0.09 : 0.11,
      map: spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const ambientParticles = new THREE.Points(ambGeo, ambMat)
    scene.add(ambientParticles)

    // Subtle perspective digital grid floor
    const grid = new THREE.GridHelper(48, 36, 0x00bfff, 0x1a284d)
    grid.position.y = -7.2
    grid.material.transparent = true
    grid.material.opacity = 0.22
    scene.add(grid)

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

    let lastWidth = window.innerWidth
    const handleResize = () => {
      const mobile = window.innerWidth < 768
      if (mobile && Math.abs(window.innerWidth - lastWidth) < 2) return
      lastWidth = window.innerWidth
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.0 : 1.75))
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      positionDna()
    }

    window.addEventListener('resize', handleResize)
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
        dnaGroup.rotation.y = elapsed * 0.24 + scrollRot + mouseX * 0.25
        dnaGroup.rotation.x = 0.14 - mouseY * 0.12

        pulses.forEach((p) => {
          const u = (elapsed * p.speed + p.offset) % 1
          p.sprite.position.copy(p.curve.getPointAt(u))
        })

        rings.forEach((r) => {
          r.mesh.rotation.z += r.speed
        })

        miniHelices.forEach((m, i) => {
          m.rotation.y += (i % 2 === 0 ? 0.004 : -0.0035)
        })

        ambientParticles.rotation.y = elapsed * 0.018
        grid.position.z = (elapsed * 0.4) % (48 / 36)
      }

      camera.position.x = mouseX * 0.6
      camera.position.y = 0.4 - mouseY * 0.4
      camera.lookAt(window.innerWidth < 768 ? 0 : 1.1, 0, 0)

      renderer.render(scene, camera)
      if (!reducedMotion) {
        frame = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', handleResize)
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

  return <div className="bg-dna-canvas" ref={containerRef} />
}

export default DnaScene
