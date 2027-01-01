import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createGlowTexture(innerHex, midHex, size = 128) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const c = size / 2
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c)
  grad.addColorStop(0, innerHex)
  grad.addColorStop(0.22, midHex)
  grad.addColorStop(0.55, 'rgba(0, 140, 255, 0.14)')
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function createSparkTexture(size = 64) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const c = size / 2
  const grad = ctx.createRadialGradient(c, c, 0, c, c, c)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.2, 'rgba(180,248,255,0.92)')
  grad.addColorStop(0.5, 'rgba(0,191,255,0.28)')
  grad.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function createCodeSprite(text, colorHex) {
  const c = document.createElement('canvas')
  c.width = 320
  c.height = 84
  const ctx = c.getContext('2d')
  ctx.font = '600 32px "JetBrains Mono", ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = colorHex
  ctx.shadowBlur = 18
  ctx.fillStyle = colorHex
  ctx.fillText(text, c.width / 2, c.height / 2)
  ctx.shadowBlur = 6
  ctx.fillStyle = 'rgba(235, 250, 255, 0.9)'
  ctx.fillText(text, c.width / 2, c.height / 2)

  const tex = new THREE.CanvasTexture(c)
  tex.needsUpdate = true
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const sprite = new THREE.Sprite(mat)
  sprite.scale.set(3.2, 0.84, 1)
  return sprite
}

function DnaScene({ onError }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const isMobile = window.innerWidth < 768

    // Scene & atmospheric depth
    const scene = new THREE.Scene()
    scene.background = null
    scene.fog = new THREE.FogExp2(0x050510, 0.036)

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, isMobile ? 21 : 17.5)

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      onError?.()
      return
    }

    const maxDpr = isMobile ? 1.0 : 1.75
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15

    const canvas = renderer.domElement
    canvas.className = 'dna-canvas'
    canvas.setAttribute('aria-hidden', 'true')
    container.appendChild(canvas)

    // Subtle cinematic lighting for molecular nodes
    scene.add(new THREE.AmbientLight(0x1b2448, 0.85))

    const keyLight = new THREE.PointLight(0x00bfff, 3.2, 42)
    keyLight.position.set(9, 8, 12)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0x8a2be2, 3.4, 42)
    rimLight.position.set(-4, -9, 6)
    scene.add(rimLight)

    const accentLight = new THREE.PointLight(0x00ffff, 2.2, 30)
    accentLight.position.set(6, -1, 10)
    scene.add(accentLight)

    // Color palette
    const colBlue = new THREE.Color('#00BFFF')
    const colCyan = new THREE.Color('#00FFFF')
    const colPurple = new THREE.Color('#8A2BE2')
    const colViolet = new THREE.Color('#B56BFF')
    const colWhite = new THREE.Color('#F2FAFF')

    const glowTex = createGlowTexture(
      'rgba(255, 255, 255, 1)',
      'rgba(100, 225, 255, 0.72)'
    )
    const sparkTex = createSparkTexture()

    // Root parallax group
    const worldGroup = new THREE.Group()
    scene.add(worldGroup)

    // DNA Assembly centered in the viewport
    const dnaAnchor = new THREE.Group()
    const getAnchorOffsetX = () => 0
    dnaAnchor.position.set(0, 0.2, 0)
    dnaAnchor.rotation.z = -0.28
    dnaAnchor.rotation.x = 0.12
    worldGroup.add(dnaAnchor)

    const dnaSpinGroup = new THREE.Group()
    dnaAnchor.add(dnaSpinGroup)

    // Helix geometry parameters
    const height = isMobile ? 18 : 23
    const radius = isMobile ? 2.0 : 2.65
    const turns = 3.2
    const totalRungs = isMobile ? 30 : 54
    const strandSamples = isMobile ? 140 : 340

    function strandPoint(t, strandIndex, target = new THREE.Vector3()) {
      const angle = t * Math.PI * 2 * turns + strandIndex * Math.PI
      const y = (t - 0.5) * height
      const r = radius + Math.sin(t * Math.PI) * 0.18
      target.set(Math.cos(angle) * r, y, Math.sin(angle) * r)
      return target
    }

    // 1. Build luminous backbone tubes for both strands
    const curves = []
    for (let s = 0; s < 2; s++) {
      const pts = []
      for (let i = 0; i <= strandSamples; i++) {
        pts.push(strandPoint(i / strandSamples, s))
      }
      const curve = new THREE.CatmullRomCurve3(pts)
      curves.push(curve)

      const tubeGeo = new THREE.TubeGeometry(curve, isMobile ? 140 : 220, 0.042, 8, false)
      const tubeMat = new THREE.MeshBasicMaterial({
        color: s === 0 ? 0x33f2ff : 0xc07dff,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      dnaSpinGroup.add(new THREE.Mesh(tubeGeo, tubeMat))

      const auraGeo = new THREE.TubeGeometry(curve, isMobile ? 90 : 140, 0.2, 8, false)
      const auraMat = new THREE.MeshBasicMaterial({
        color: s === 0 ? 0x00d9ff : 0x9d4edd,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      dnaSpinGroup.add(new THREE.Mesh(auraGeo, auraMat))
    }

    // 2. Dense glowing particle cloud wrapped closely around the two strands
    const helixParticleCount = isMobile ? 420 : 1450
    const hPositions = new Float32Array(helixParticleCount * 3)
    const hColors = new Float32Array(helixParticleCount * 3)
    const tmp = new THREE.Vector3()
    const tmpColor = new THREE.Color()

    for (let i = 0; i < helixParticleCount; i++) {
      const s = i % 2
      const t = Math.random()
      strandPoint(t, s, tmp)

      const scatter = Math.random() * Math.random() * 0.42
      const theta = Math.random() * Math.PI * 2
      const phi = (Math.random() - 0.5) * Math.PI
      tmp.x += Math.cos(theta) * Math.cos(phi) * scatter
      tmp.y += Math.sin(phi) * scatter * 0.65
      tmp.z += Math.sin(theta) * Math.cos(phi) * scatter

      hPositions[i * 3] = tmp.x
      hPositions[i * 3 + 1] = tmp.y
      hPositions[i * 3 + 2] = tmp.z

      const mix = t * 0.65 + Math.random() * 0.35
      if (s === 0) {
        tmpColor.copy(colBlue).lerp(colCyan, mix)
      } else {
        tmpColor.copy(colPurple).lerp(colViolet, mix)
      }
      if (Math.random() > 0.92) {
        tmpColor.lerp(colWhite, 0.72)
      }

      hColors[i * 3] = tmpColor.r
      hColors[i * 3 + 1] = tmpColor.g
      hColors[i * 3 + 2] = tmpColor.b
    }

    const helixPointsGeo = new THREE.BufferGeometry()
    helixPointsGeo.setAttribute('position', new THREE.BufferAttribute(hPositions, 3))
    helixPointsGeo.setAttribute('color', new THREE.BufferAttribute(hColors, 3))

    const helixPointsMat = new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.27,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
    dnaSpinGroup.add(new THREE.Points(helixPointsGeo, helixPointsMat))

    // 3. Base-pair molecular rungs + glowing nodes
    const rungPositions = []
    const rungColors = []
    const nodePositions = new Float32Array(totalRungs * 3 * 3)
    const nodeColors = new Float32Array(totalRungs * 3 * 3)
    const pA = new THREE.Vector3()
    const pB = new THREE.Vector3()
    const pMid = new THREE.Vector3()

    const atomGeo = new THREE.SphereGeometry(0.088, 10, 10)
    const atomMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const atomInstanced = new THREE.InstancedMesh(atomGeo, atomMat, totalRungs * 2)
    const dummy = new THREE.Object3D()

    for (let i = 0; i < totalRungs; i++) {
      const t = i / (totalRungs - 1)
      strandPoint(t, 0, pA)
      strandPoint(t, 1, pB)
      pMid.addVectors(pA, pB).multiplyScalar(0.5)

      rungPositions.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z)
      const cA = colCyan.clone().lerp(colBlue, t * 0.45)
      const cB = colPurple.clone().lerp(colViolet, 1 - t * 0.4)
      rungColors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b)

      const idx = i * 9
      nodePositions[idx] = pA.x
      nodePositions[idx + 1] = pA.y
      nodePositions[idx + 2] = pA.z
      nodePositions[idx + 3] = pB.x
      nodePositions[idx + 4] = pB.y
      nodePositions[idx + 5] = pB.z
      nodePositions[idx + 6] = pMid.x
      nodePositions[idx + 7] = pMid.y
      nodePositions[idx + 8] = pMid.z

      const cMid = cA.clone().lerp(cB, 0.5).lerp(colWhite, 0.35)
      nodeColors[idx] = cA.r
      nodeColors[idx + 1] = cA.g
      nodeColors[idx + 2] = cA.b
      nodeColors[idx + 3] = cB.r
      nodeColors[idx + 4] = cB.g
      nodeColors[idx + 5] = cB.b
      nodeColors[idx + 6] = cMid.r
      nodeColors[idx + 7] = cMid.g
      nodeColors[idx + 8] = cMid.b

      dummy.position.copy(pA)
      dummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.4)
      dummy.updateMatrix()
      atomInstanced.setMatrixAt(i * 2, dummy.matrix)
      atomInstanced.setColorAt(i * 2, cA.clone().lerp(colWhite, 0.4))

      dummy.position.copy(pB)
      dummy.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.4)
      dummy.updateMatrix()
      atomInstanced.setMatrixAt(i * 2 + 1, dummy.matrix)
      atomInstanced.setColorAt(i * 2 + 1, cB.clone().lerp(colWhite, 0.35))
    }

    atomInstanced.instanceMatrix.needsUpdate = true
    if (atomInstanced.instanceColor) atomInstanced.instanceColor.needsUpdate = true
    dnaSpinGroup.add(atomInstanced)

    const rungGeo = new THREE.BufferGeometry()
    rungGeo.setAttribute('position', new THREE.Float32BufferAttribute(rungPositions, 3))
    rungGeo.setAttribute('color', new THREE.Float32BufferAttribute(rungColors, 3))
    const rungMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    dnaSpinGroup.add(new THREE.LineSegments(rungGeo, rungMat))

    const nodeGeo = new THREE.BufferGeometry()
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3))
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3))
    const nodeMat = new THREE.PointsMaterial({
      size: isMobile ? 0.48 : 0.56,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
    dnaSpinGroup.add(new THREE.Points(nodeGeo, nodeMat))

    // 4. Smooth travelling light trails racing along both DNA strands
    const trailParticlesPerPulse = 26
    const pulseConfigs = [
      { strand: 0, offset: 0.0, speed: 0.145, color: colCyan },
      { strand: 0, offset: 0.34, speed: 0.12, color: colWhite },
      { strand: 0, offset: 0.68, speed: 0.155, color: colBlue },
      { strand: 1, offset: 0.18, speed: 0.135, color: colViolet },
      { strand: 1, offset: 0.52, speed: 0.11, color: colWhite },
      { strand: 1, offset: 0.82, speed: 0.14, color: colPurple },
    ]
    const totalTrailPts = pulseConfigs.length * trailParticlesPerPulse
    const trailPositions = new Float32Array(totalTrailPts * 3)
    const trailColors = new Float32Array(totalTrailPts * 3)

    const trailGeo = new THREE.BufferGeometry()
    trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3))
    trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3))

    const trailMat = new THREE.PointsMaterial({
      size: isMobile ? 1.15 : 1.5,
      map: sparkTex,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
    dnaSpinGroup.add(new THREE.Points(trailGeo, trailMat))

    // 4b. Floating ultra-bright glowing energy orbs drifting inside the DNA core
    const coreOrbPalette = [colWhite, colCyan, colBlue, colViolet, colWhite, colPurple]
    const coreOrbCount = isMobile ? 10 : 16
    const coreOrbs = Array.from({ length: coreOrbCount }, (_, i) => {
      const mat = new THREE.SpriteMaterial({
        map: glowTex,
        color: coreOrbPalette[i % coreOrbPalette.length],
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const sprite = new THREE.Sprite(mat)
      const baseScale = (isMobile ? 2.4 : 3.2) + Math.random() * 1.8
      sprite.scale.setScalar(baseScale)
      dnaSpinGroup.add(sprite)

      // White-hot bright inner core sprite
      const coreMat = new THREE.SpriteMaterial({
        map: sparkTex,
        color: 0xffffff,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const coreSprite = new THREE.Sprite(coreMat)
      coreSprite.scale.setScalar(baseScale * 0.42)
      dnaSpinGroup.add(coreSprite)

      return {
        sprite,
        coreSprite,
        baseScale,
        offset: i / coreOrbCount,
        speed: 0.045 + Math.random() * 0.045,
        orbitRadius: 0.1 + Math.random() * 1.15,
        phase: Math.random() * Math.PI * 2,
      }
    })

    // 5. Floating depth-of-field ambient molecular particles
    const ambientCount = isMobile ? 95 : 340
    const ambPositions = new Float32Array(ambientCount * 3)
    const ambColors = new Float32Array(ambientCount * 3)
    const ambMeta = []
    const palette = [colBlue, colCyan, colPurple, colViolet, colWhite]

    for (let i = 0; i < ambientCount; i++) {
      const x = (Math.random() - 0.5) * 34
      const y = (Math.random() - 0.5) * 26
      const z = (Math.random() - 0.5) * 24 - 2
      ambPositions[i * 3] = x
      ambPositions[i * 3 + 1] = y
      ambPositions[i * 3 + 2] = z

      const c = palette[Math.floor(Math.random() * palette.length)]
      const brightness = 0.55 + Math.random() * 0.45
      ambColors[i * 3] = c.r * brightness
      ambColors[i * 3 + 1] = c.g * brightness
      ambColors[i * 3 + 2] = c.b * brightness

      ambMeta.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        speed: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        amp: 0.25 + Math.random() * 0.65,
      })
    }

    const ambGeo = new THREE.BufferGeometry()
    ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPositions, 3))
    ambGeo.setAttribute('color', new THREE.BufferAttribute(ambColors, 3))
    const ambMat = new THREE.PointsMaterial({
      size: isMobile ? 0.22 : 0.26,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
    worldGroup.add(new THREE.Points(ambGeo, ambMat))

    // 6. Subtle molecular wireframe rings floating in background depth
    const ringsGroup = new THREE.Group()
    ringsGroup.position.set(getAnchorOffsetX() * 0.72, 0, -6.5)
    worldGroup.add(ringsGroup)

    function addHexRing(rad, zOffset, colorHex, opacity, rotX, rotY) {
      const geo = new THREE.RingGeometry(rad - 0.035, rad, 6)
      const mat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.z = zOffset
      mesh.rotation.set(rotX, rotY, Math.random() * Math.PI)
      ringsGroup.add(mesh)
      return mesh
    }

    const hexRings = [
      addHexRing(5.8, -1.5, 0x00bfff, 0.14, 0.35, -0.2),
      addHexRing(7.4, -3.5, 0x8a2be2, 0.11, -0.25, 0.45),
      addHexRing(3.9, 1.2, 0x00ffff, 0.09, 0.6, 0.2),
    ]

    // 7. Subtle perspective digital grid plane at the bottom abyss
    const gridHelper = new THREE.GridHelper(52, 34, 0x00bfff, 0x2f1e6b)
    gridHelper.position.set(0, -9.8, -4)
    gridHelper.material.transparent = true
    gridHelper.material.opacity = 0.16
    gridHelper.material.depthWrite = false
    worldGroup.add(gridHelper)

    // 8. Mini 3D DNA double-helices floating across background depth
    const miniDnaGroup = new THREE.Group()
    worldGroup.add(miniDnaGroup)

    function createMiniDNA(opts) {
      const g = new THREE.Group()
      const spin = new THREE.Group()
      g.add(spin)

      const h = opts.height
      const r = opts.radius
      const miniTurns = opts.turns
      const rungs = opts.rungs
      const segs = 48

      const sPoint = (t, strand, out = new THREE.Vector3()) => {
        const a = t * Math.PI * 2 * miniTurns + strand * Math.PI
        return out.set(Math.cos(a) * r, (t - 0.5) * h, Math.sin(a) * r)
      }

      const miniCurves = []
      for (let s = 0; s < 2; s++) {
        const pts = []
        for (let i = 0; i <= segs; i++) pts.push(sPoint(i / segs, s))
        const curve = new THREE.CatmullRomCurve3(pts)
        miniCurves.push(curve)
        const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.036, 6, false)
        const tubeMat = new THREE.MeshBasicMaterial({
          color: s === 0 ? 0x33f2ff : 0xc07dff,
          transparent: true,
          opacity: Math.min(0.95, opts.opacity + 0.36),
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        spin.add(new THREE.Mesh(tubeGeo, tubeMat))
      }

      const mRungPos = []
      const mNodePos = new Float32Array(rungs * 2 * 3)
      const mNodeCol = new Float32Array(rungs * 2 * 3)
      const a = new THREE.Vector3()
      const b = new THREE.Vector3()

      for (let i = 0; i < rungs; i++) {
        const t = i / (rungs - 1)
        sPoint(t, 0, a)
        sPoint(t, 1, b)
        mRungPos.push(a.x, a.y, a.z, b.x, b.y, b.z)

        const idx = i * 6
        mNodePos[idx] = a.x
        mNodePos[idx + 1] = a.y
        mNodePos[idx + 2] = a.z
        mNodePos[idx + 3] = b.x
        mNodePos[idx + 4] = b.y
        mNodePos[idx + 5] = b.z

        const cA = colCyan.clone().lerp(colBlue, t * 0.5)
        const cB = colPurple.clone().lerp(colViolet, 1 - t * 0.5)
        mNodeCol[idx] = cA.r
        mNodeCol[idx + 1] = cA.g
        mNodeCol[idx + 2] = cA.b
        mNodeCol[idx + 3] = cB.r
        mNodeCol[idx + 4] = cB.g
        mNodeCol[idx + 5] = cB.b
      }

      const mRungGeo = new THREE.BufferGeometry()
      mRungGeo.setAttribute('position', new THREE.Float32BufferAttribute(mRungPos, 3))
      spin.add(
        new THREE.LineSegments(
          mRungGeo,
          new THREE.LineBasicMaterial({
            color: 0x00bfff,
            transparent: true,
            opacity: opts.opacity * 0.6,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
      )

      const mNodeGeo = new THREE.BufferGeometry()
      mNodeGeo.setAttribute('position', new THREE.BufferAttribute(mNodePos, 3))
      mNodeGeo.setAttribute('color', new THREE.BufferAttribute(mNodeCol, 3))
      spin.add(
        new THREE.Points(
          mNodeGeo,
          new THREE.PointsMaterial({
            size: 0.52,
            map: glowTex,
            vertexColors: true,
            transparent: true,
            opacity: Math.min(1, opts.opacity + 0.48),
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            sizeAttenuation: true,
          })
        )
      )

      // Bright glowing travelling light pulses + white-hot core on each mini DNA strand
      const miniPulses = [
        { curve: miniCurves[0], offset: 0.0, speed: 0.19, color: colCyan },
        { curve: miniCurves[1], offset: 0.5, speed: 0.17, color: colViolet },
      ].map(({ curve, offset, speed, color }) => {
        const halo = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color,
            transparent: true,
            opacity: 0.95,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
        halo.scale.setScalar(1.35)
        const spark = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: sparkTex,
            color: 0xffffff,
            transparent: true,
            opacity: 1,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
        spark.scale.setScalar(0.62)
        spin.add(halo)
        spin.add(spark)
        return { curve, offset, speed, halo, spark }
      })

      // Soft pulsing core glow orb floating inside the mini DNA center
      const coreGlow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: opts.phase > 2.5 ? colViolet : colCyan,
          transparent: true,
          opacity: 0.52,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      )
      coreGlow.scale.setScalar(opts.radius * 3.4)
      spin.add(coreGlow)

      g.position.set(opts.x, opts.y, opts.z)
      g.rotation.set(opts.rotX, 0, opts.rotZ)
      miniDnaGroup.add(g)

      return {
        group: g,
        spin,
        height: h,
        radius: r,
        miniPulses,
        coreGlow,
        baseX: opts.x,
        baseY: opts.y,
        baseRotX: opts.rotX,
        baseRotZ: opts.rotZ,
        speed: opts.speed,
        phase: opts.phase,
        parallax: opts.parallax,
      }
    }

    const miniDnaConfigs = isMobile
      ? [
          { x: -5.4, y: 4.8, z: -7.5, height: 6.2, radius: 0.72, turns: 2.1, rungs: 14, opacity: 0.42, rotX: 0.25, rotZ: 0.48, speed: 0.52, phase: 0.3, parallax: 1.5 },
          { x: 5.8, y: -4.2, z: -8.5, height: 5.6, radius: 0.66, turns: 2.0, rungs: 13, opacity: 0.38, rotX: -0.2, rotZ: -0.55, speed: -0.45, phase: 1.9, parallax: 1.8 },
          { x: -4.6, y: -6.0, z: -9.8, height: 4.8, radius: 0.55, turns: 1.8, rungs: 11, opacity: 0.32, rotX: 0.3, rotZ: -0.35, speed: 0.6, phase: 3.1, parallax: 1.2 },
        ]
      : [
          { x: -10.8, y: 4.2, z: -6.5, height: 7.4, radius: 0.85, turns: 2.3, rungs: 16, opacity: 0.46, rotX: 0.22, rotZ: 0.42, speed: 0.48, phase: 0.2, parallax: 1.6 },
          { x: 11.4, y: 4.6, z: -8.2, height: 6.4, radius: 0.76, turns: 2.0, rungs: 14, opacity: 0.4, rotX: -0.18, rotZ: -0.46, speed: -0.42, phase: 1.6, parallax: 2.1 },
          { x: -9.4, y: -5.4, z: -8.8, height: 6.0, radius: 0.68, turns: 1.9, rungs: 13, opacity: 0.36, rotX: 0.28, rotZ: -0.52, speed: 0.56, phase: 2.8, parallax: 1.4 },
          { x: 10.2, y: -4.8, z: -5.8, height: 6.8, radius: 0.78, turns: 2.2, rungs: 15, opacity: 0.42, rotX: -0.25, rotZ: 0.38, speed: -0.5, phase: 4.1, parallax: 1.9 },
          { x: 2.6, y: 6.4, z: -12.0, height: 5.2, radius: 0.6, turns: 1.8, rungs: 12, opacity: 0.28, rotX: 0.15, rotZ: 0.85, speed: 0.38, phase: 5.0, parallax: 0.9 },
        ]
    const miniDnas = miniDnaConfigs.map(createMiniDNA)

    // 9. Floating glowing code words / AI snippets in 3D depth
    const codeWordsGroup = new THREE.Group()
    worldGroup.add(codeWordsGroup)

    const codePool = [
      'Python',
      'RAG',
      'FastAPI',
      'PyTorch',
      'Qwen3',
      'LLM',
      'CatBoost',
      'async()',
      'def ai():',
      '</>',
      '0101',
      'SQL',
      'API',
      'neural',
      'vector',
      'import',
      '0xFF',
      'LightGBM',
      'agent',
      '∇L',
    ]
    const wordPalette = ['#00FFFF', '#00BFFF', '#B56BFF', '#8A2BE2', '#7CE8FF']
    const wordCount = isMobile ? 7 : 18
    const codeWords = []

    for (let i = 0; i < wordCount; i++) {
      const label = codePool[i % codePool.length]
      const colorHex = wordPalette[i % wordPalette.length]
      const sprite = createCodeSprite(label, colorHex)

      const angle = (i / wordCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4
      const rx = isMobile ? 5.2 + Math.random() * 3.8 : 7.5 + Math.random() * 7.5
      const ry = isMobile ? 6.5 + Math.random() * 3.8 : 4.2 + Math.random() * 5.2
      const baseX = Math.cos(angle) * rx
      const baseY = Math.sin(angle) * ry
      const baseZ = -2.5 - Math.random() * 10.5
      const scale = 0.72 + Math.random() * 0.5

      sprite.position.set(baseX, baseY, baseZ)
      sprite.scale.multiplyScalar(scale)
      const baseOpacity = 0.28 + Math.random() * 0.34
      sprite.material.opacity = baseOpacity
      codeWordsGroup.add(sprite)

      codeWords.push({
        sprite,
        baseX,
        baseY,
        baseZ,
        baseOpacity,
        speed: 0.35 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        parallax: 0.7 + (1 - Math.abs(baseZ) / 14) * 1.9,
      })
    }

    // Mouse / touch parallax & scroll tracking
    const targetMouse = { x: 0, y: 0 }
    const currentMouse = { x: 0, y: 0 }
    let cursorEnergy = 0
    let lastMouseX = 0
    let lastMouseY = 0
    let scrollFactor = 0

    const updatePointer = (clientX, clientY) => {
      const nx = (clientX / window.innerWidth) * 2 - 1
      const ny = (clientY / window.innerHeight) * 2 - 1
      const dx = nx - lastMouseX
      const dy = ny - lastMouseY
      cursorEnergy = Math.min(1, cursorEnergy + Math.hypot(dx, dy) * 2.5)
      lastMouseX = nx
      lastMouseY = ny
      targetMouse.x = nx
      targetMouse.y = ny
    }

    const onPointerMove = (e) => {
      updatePointer(e.clientX, e.clientY)
    }

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY)
      }
    }

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollFactor = window.scrollY / maxScroll
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // Update travelling light trail positions along curves
    const trailPosAttr = trailGeo.getAttribute('position')
    const trailColAttr = trailGeo.getAttribute('color')
    const trailTmp = new THREE.Vector3()

    function updateTrails(elapsed) {
      let ptr = 0
      for (let p = 0; p < pulseConfigs.length; p++) {
        const cfg = pulseConfigs[p]
        const curve = curves[cfg.strand]
        const headT = (elapsed * cfg.speed + cfg.offset) % 1

        for (let k = 0; k < trailParticlesPerPulse; k++) {
          const frac = k / (trailParticlesPerPulse - 1)
          const t = (headT - frac * 0.11 + 1) % 1
          curve.getPoint(t, trailTmp)

          trailPosAttr.array[ptr * 3] = trailTmp.x
          trailPosAttr.array[ptr * 3 + 1] = trailTmp.y
          trailPosAttr.array[ptr * 3 + 2] = trailTmp.z

          const falloff = Math.pow(1 - frac, 1.85)
          const c = k < 3 ? colWhite : cfg.color
          trailColAttr.array[ptr * 3] = c.r * falloff
          trailColAttr.array[ptr * 3 + 1] = c.g * falloff
          trailColAttr.array[ptr * 3 + 2] = c.b * falloff
          ptr++
        }
      }
      trailPosAttr.needsUpdate = true
      trailColAttr.needsUpdate = true
    }

    // Resize handling
    let lastWidth = window.innerWidth
    let lastHeight = window.innerHeight
    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      if (w === lastWidth && Math.abs(h - lastHeight) < 120) return
      lastWidth = w
      lastHeight = h
      camera.aspect = w / h
      camera.position.z = w < 768 ? 22 : 17.5
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      dnaAnchor.position.x = getAnchorOffsetX()
      ringsGroup.position.x = getAnchorOffsetX() * 0.72
    }
    window.addEventListener('resize', onResize, { passive: true })

    // Animation loop with tab visibility pause
    let rafId = null
    let isPaused = false
    const clock = new THREE.Clock()
    const ambPosAttr = ambGeo.getAttribute('position')
    let extraSpin = 0

    function renderFrame(elapsed) {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.065
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.065
      cursorEnergy *= 0.94
      extraSpin += cursorEnergy * 0.032

      dnaSpinGroup.rotation.y =
        elapsed * 0.28 + scrollFactor * 1.4 + currentMouse.x * 0.9 + extraSpin
      dnaAnchor.position.x = getAnchorOffsetX() + currentMouse.x * 2.1
      dnaAnchor.position.y =
        0.2 + Math.sin(elapsed * 0.6) * 0.35 - scrollFactor * 0.85 - currentMouse.y * 1.25
      dnaAnchor.rotation.z = -0.28 - currentMouse.x * 0.22
      dnaAnchor.rotation.x = 0.12 + currentMouse.y * 0.3

      worldGroup.rotation.y = currentMouse.x * 0.18
      worldGroup.rotation.x = currentMouse.y * 0.1
      ringsGroup.position.x = getAnchorOffsetX() * 0.72 - currentMouse.x * 1.1
      ringsGroup.position.y = currentMouse.y * 0.7

      camera.position.x = currentMouse.x * 0.85
      camera.position.y = -currentMouse.y * 0.55
      camera.lookAt(0, 0, 0)

      for (let i = 0; i < ambientCount; i++) {
        const m = ambMeta[i]
        ambPosAttr.array[i * 3] = m.baseX + Math.sin(elapsed * m.speed + m.phase) * m.amp * 0.45
        ambPosAttr.array[i * 3 + 1] = m.baseY + Math.cos(elapsed * m.speed * 0.8 + m.phase) * m.amp
      }
      ambPosAttr.needsUpdate = true

      hexRings[0].rotation.z = elapsed * 0.05 + currentMouse.x * 0.25
      hexRings[1].rotation.z = -elapsed * 0.035 - currentMouse.y * 0.2
      hexRings[2].rotation.z = elapsed * 0.075 + currentMouse.x * 0.35

      updateTrails(elapsed + extraSpin * 1.6)

      // Animate ultra-bright glowing energy orbs floating inside the DNA helix
      for (let i = 0; i < coreOrbs.length; i++) {
        const orb = coreOrbs[i]
        const t = (elapsed * orb.speed + orb.offset) % 1
        const angle = elapsed * 0.75 + orb.phase
        const y = (t - 0.5) * height * 0.94
        const r = orb.orbitRadius + Math.sin(elapsed * 1.2 + orb.phase) * 0.25
        const px = Math.cos(angle) * r
        const pz = Math.sin(angle) * r
        orb.sprite.position.set(px, y, pz)
        orb.coreSprite.position.set(px, y, pz)
        const pulse = 0.85 + 0.38 * Math.sin(elapsed * 2.4 + orb.phase)
        orb.sprite.scale.setScalar(orb.baseScale * pulse)
        orb.coreSprite.scale.setScalar(orb.baseScale * 0.44 * pulse)
        const edgeFade = Math.sin(t * Math.PI)
        orb.sprite.material.opacity = Math.min(1, edgeFade * (0.8 + 0.3 * pulse + cursorEnergy * 0.2))
        orb.coreSprite.material.opacity = Math.min(1, edgeFade * (0.9 + 0.15 * pulse))
      }

      const miniPulseTmp = new THREE.Vector3()
      for (let i = 0; i < miniDnas.length; i++) {
        const md = miniDnas[i]
        md.spin.rotation.y =
          elapsed * md.speed + currentMouse.x * 1.15 + extraSpin * (i % 2 === 0 ? 1.2 : -1.0)
        md.group.position.x =
          md.baseX - currentMouse.x * md.parallax + Math.sin(elapsed * 0.4 + md.phase) * 0.28
        md.group.position.y =
          md.baseY +
          currentMouse.y * md.parallax * 0.7 +
          Math.cos(elapsed * 0.5 + md.phase) * 0.42 -
          scrollFactor * 0.65
        md.group.rotation.x = md.baseRotX + currentMouse.y * 0.24
        md.group.rotation.z = md.baseRotZ - currentMouse.x * 0.18

        // Animate glowing travelling light pulses on each mini DNA
        for (let p = 0; p < md.miniPulses.length; p++) {
          const mp = md.miniPulses[p]
          const t = (elapsed * mp.speed + mp.offset + md.phase * 0.1) % 1
          mp.curve.getPoint(t, miniPulseTmp)
          mp.halo.position.copy(miniPulseTmp)
          mp.spark.position.copy(miniPulseTmp)
          const pulseScale = 0.85 + 0.35 * Math.sin(elapsed * 3.0 + p * 2 + md.phase)
          const edge = Math.sin(t * Math.PI)
          mp.halo.scale.setScalar(1.4 * pulseScale)
          mp.spark.scale.setScalar(0.62 * pulseScale)
          mp.halo.material.opacity = Math.min(1, edge * 0.95)
          mp.spark.material.opacity = Math.min(1, edge * 1.0)
        }

        // Gentle pulsing core glow inside each mini DNA
        const corePulse = 0.86 + 0.3 * Math.sin(elapsed * 1.9 + md.phase)
        md.coreGlow.position.y = Math.sin(elapsed * 0.9 + md.phase) * md.height * 0.22
        md.coreGlow.scale.setScalar(md.radius * 3.5 * corePulse)
        md.coreGlow.material.opacity = 0.4 + 0.25 * corePulse
      }

      for (let i = 0; i < codeWords.length; i++) {
        const w = codeWords[i]
        w.sprite.position.x =
          w.baseX - currentMouse.x * w.parallax + Math.sin(elapsed * w.speed * 0.7 + w.phase) * 0.35
        w.sprite.position.y =
          w.baseY +
          currentMouse.y * w.parallax * 0.75 +
          Math.cos(elapsed * w.speed + w.phase) * 0.45 -
          scrollFactor * 0.5
        w.sprite.material.opacity = Math.min(
          0.88,
          w.baseOpacity * (0.78 + 0.22 * Math.sin(elapsed * 1.4 + w.phase)) + cursorEnergy * 0.22
        )
      }

      accentLight.intensity = 2.0 + Math.sin(elapsed * 1.3) * 0.45 + cursorEnergy * 1.8
      accentLight.position.x = currentMouse.x * 6
      accentLight.position.y = -currentMouse.y * 5

      renderer.render(scene, camera)
    }

    function animate() {
      if (isPaused) return
      rafId = requestAnimationFrame(animate)
      renderFrame(clock.getElapsedTime())
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true
        if (rafId) cancelAnimationFrame(rafId)
      } else {
        isPaused = false
        if (!prefersReducedMotion) animate()
      }
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    renderFrame(0.6)
    if (!prefersReducedMotion) {
      animate()
    }

    return () => {
      isPaused = true
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)

      glowTex.dispose()
      sparkTex.dispose()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => {
              if (m.map && m.map !== glowTex && m.map !== sparkTex) m.map.dispose()
              m.dispose()
            })
          } else {
            if (obj.material.map && obj.material.map !== glowTex && obj.material.map !== sparkTex) {
              obj.material.map.dispose()
            }
            obj.material.dispose()
          }
        }
      })
      renderer.dispose()
      if (canvas.parentNode === container) {
        container.removeChild(canvas)
      }
    }
  }, [onError])

  return <div className="hero-dna-canvas" ref={containerRef} />
}

export default DnaScene
