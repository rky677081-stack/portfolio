import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function createCarbonTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#090b12'
  ctx.fillRect(0, 0, 64, 64)
  for (let y = 0; y < 64; y += 8) {
    for (let x = 0; x < 64; x += 8) {
      const alt = ((x + y) / 8) % 2 === 0
      ctx.fillStyle = alt ? '#151a28' : '#0b0e18'
      ctx.fillRect(x, y, 4, 4)
      ctx.fillStyle = alt ? '#0d111d' : '#1b2234'
      ctx.fillRect(x + 4, y + 4, 4, 4)
    }
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(6, 6)
  return texture
}

function createRoadTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#070812'
  ctx.fillRect(0, 0, 256, 256)

  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const v = 12 + Math.floor(Math.random() * 22)
    ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 12})`
    ctx.fillRect(x, y, 2, 2)
  }

  // Subtle racing lane reflections
  ctx.fillStyle = 'rgba(0, 191, 255, 0.08)'
  ctx.fillRect(28, 0, 3, 256)
  ctx.fillRect(225, 0, 3, 256)

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(1, 10)
  return texture
}

function createUnderGlowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 122)
  grad.addColorStop(0, 'rgba(0, 255, 255, 0.65)')
  grad.addColorStop(0.35, 'rgba(0, 191, 255, 0.35)')
  grad.addColorStop(0.7, 'rgba(138, 43, 226, 0.16)')
  grad.addColorStop(1, 'rgba(5, 5, 16, 0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(canvas)
}

function createStudioEnvMap(renderer) {
  const envScene = new THREE.Scene()
  envScene.background = new THREE.Color(0x050510)

  const strips = [
    { pos: [0, 8, 0], size: [18, 0.6, 1.5], color: 0xffffff, intensity: 2.2 },
    { pos: [-8, 5, 4], size: [0.5, 6, 14], color: 0x00bfff, intensity: 2.0 },
    { pos: [8, 5, -2], size: [0.5, 6, 14], color: 0x8a2be2, intensity: 2.2 },
    { pos: [0, 3.5, 9], size: [16, 1.2, 0.5], color: 0x00ffff, intensity: 1.8 },
    { pos: [0, 4, -9], size: [16, 1.4, 0.5], color: 0x8a2be2, intensity: 1.8 },
  ]

  strips.forEach(({ pos, size, color }) => {
    const geo = new THREE.BoxGeometry(size[0], size[1], size[2])
    const mat = new THREE.MeshBasicMaterial({ color })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(pos[0], pos[1], pos[2])
    envScene.add(mesh)
  })

  const pmrem = new THREE.PMREMGenerator(renderer)
  pmrem.compileEquirectangularShader()
  const rt = pmrem.fromScene(envScene, 0.04)
  pmrem.dispose()

  envScene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose()
    if (obj.material) obj.material.dispose()
  })

  return rt
}

function buildSupercar(carbonTex, underGlowTex) {
  const car = new THREE.Group()

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: 0x080b14,
    metalness: 0.92,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.8,
  })

  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x161b2a,
    map: carbonTex,
    metalness: 0.65,
    roughness: 0.35,
  })

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x060b1c,
    metalness: 0.8,
    roughness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88,
    envMapIntensity: 2.2,
  })

  const cyanLedMat = new THREE.MeshBasicMaterial({ color: 0x00ffff })
  const blueLedMat = new THREE.MeshBasicMaterial({ color: 0x00bfff })
  const purpleLedMat = new THREE.MeshBasicMaterial({ color: 0x8a2be2 })
  const whiteLedMat = new THREE.MeshBasicMaterial({ color: 0xdff8ff })

  // Main aerodynamic lower body profile extruded along X
  const bodyShape = new THREE.Shape()
  bodyShape.moveTo(-2.35, 0.24)
  bodyShape.lineTo(-2.42, 0.44)
  bodyShape.quadraticCurveTo(-2.22, 0.68, -1.65, 0.78)
  bodyShape.lineTo(-0.95, 0.88)
  bodyShape.quadraticCurveTo(-0.25, 1.32, 0.55, 1.28)
  bodyShape.quadraticCurveTo(1.35, 1.22, 2.08, 0.9)
  bodyShape.lineTo(2.38, 0.82)
  bodyShape.lineTo(2.46, 0.56)
  bodyShape.lineTo(2.36, 0.24)
  bodyShape.closePath()

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.86,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.08,
    bevelSegments: 5,
    curveSegments: 16,
  })
  bodyGeo.center()
  const bodyMesh = new THREE.Mesh(bodyGeo, paintMat)
  bodyMesh.rotation.y = Math.PI / 2
  bodyMesh.position.y = 0.72
  car.add(bodyMesh)

  // Sculpted cockpit canopy glass
  const canopyShape = new THREE.Shape()
  canopyShape.moveTo(-0.92, 0.86)
  canopyShape.quadraticCurveTo(-0.22, 1.36, 0.56, 1.3)
  canopyShape.quadraticCurveTo(1.22, 1.23, 1.65, 0.92)
  canopyShape.lineTo(1.25, 0.86)
  canopyShape.closePath()

  const canopyGeo = new THREE.ExtrudeGeometry(canopyShape, {
    depth: 1.34,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.05,
    bevelSegments: 4,
  })
  canopyGeo.center()
  const canopyMesh = new THREE.Mesh(canopyGeo, glassMat)
  canopyMesh.rotation.y = Math.PI / 2
  canopyMesh.position.set(0, 1.07, -0.02)
  car.add(canopyMesh)

  // Wide rear haunches / fender flares
  const haunchGeo = new THREE.BoxGeometry(0.28, 0.36, 1.38)
  ;[-0.98, 0.98].forEach((x) => {
    const haunch = new THREE.Mesh(haunchGeo, paintMat)
    haunch.position.set(x, 0.62, -1.32)
    car.add(haunch)
  })

  // Carbon-fiber front splitter & side skirts
  const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.06, 0.58), carbonMat)
  splitter.position.set(0, 0.21, 2.34)
  car.add(splitter)

  const skirtGeo = new THREE.BoxGeometry(0.18, 0.08, 2.35)
  const skirtLedGeo = new THREE.BoxGeometry(0.03, 0.025, 2.05)
  ;[-1.02, 1.02].forEach((x) => {
    const skirt = new THREE.Mesh(skirtGeo, carbonMat)
    skirt.position.set(x, 0.22, 0.05)
    car.add(skirt)

    const skirtLed = new THREE.Mesh(skirtLedGeo, x < 0 ? blueLedMat : purpleLedMat)
    skirtLed.position.set(x + (x < 0 ? -0.095 : 0.095), 0.23, 0.05)
    car.add(skirtLed)
  })

  // Carbon rear diffuser
  const diffuser = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 0.42), carbonMat)
  diffuser.position.set(0, 0.25, -2.35)
  car.add(diffuser)

  // Futuristic rear spoiler wing
  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.05, 0.34), carbonMat)
  wingBlade.position.set(0, 1.24, -2.26)
  wingBlade.rotation.x = 0.14
  car.add(wingBlade)

  const wingEdge = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.02, 0.03), purpleLedMat)
  wingEdge.position.set(0, 1.255, -2.42)
  car.add(wingEdge)

  const strutGeo = new THREE.BoxGeometry(0.05, 0.34, 0.18)
  const endplateGeo = new THREE.BoxGeometry(0.04, 0.22, 0.46)
  ;[-0.64, 0.64].forEach((x) => {
    const strut = new THREE.Mesh(strutGeo, carbonMat)
    strut.position.set(x, 1.07, -2.18)
    car.add(strut)
  })
  ;[-1.08, 1.08].forEach((x) => {
    const plate = new THREE.Mesh(endplateGeo, carbonMat)
    plate.position.set(x, 1.22, -2.24)
    car.add(plate)
  })

  // Aggressive LED headlights (dual sharp blades)
  const hlGeo = new THREE.BoxGeometry(0.48, 0.045, 0.12)
  const hlDrGeo = new THREE.BoxGeometry(0.42, 0.02, 0.1)
  ;[-0.72, 0.72].forEach((x) => {
    const blade = new THREE.Mesh(hlGeo, whiteLedMat)
    blade.position.set(x, 0.56, 2.43)
    blade.rotation.z = x < 0 ? 0.18 : -0.18
    car.add(blade)

    const drl = new THREE.Mesh(hlDrGeo, cyanLedMat)
    drl.position.set(x, 0.51, 2.45)
    drl.rotation.z = x < 0 ? 0.18 : -0.18
    car.add(drl)
  })

  // Full-width neon rear lightbar
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.055, 0.06), purpleLedMat)
  tailBar.position.set(0, 0.79, -2.47)
  car.add(tailBar)

  const tailInner = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.022, 0.07), blueLedMat)
  tailInner.position.set(0, 0.79, -2.48)
  car.add(tailInner)

  // Futuristic turbine wheels
  const wheelPositions = [
    [-1.0, 0.39, 1.48],
    [1.0, 0.39, 1.48],
    [-1.02, 0.41, -1.44],
    [1.02, 0.41, -1.44],
  ]

  const wheels = []
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0a0b10, roughness: 0.72, metalness: 0.15 })
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x8ea4c8, roughness: 0.22, metalness: 0.92 })

  wheelPositions.forEach(([x, y, z], idx) => {
    const radius = idx >= 2 ? 0.41 : 0.39
    const wheel = new THREE.Group()
    wheel.position.set(x, y, z)

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.3, 28), tireMat)
    tire.rotation.z = Math.PI / 2
    wheel.add(tire)

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.68, radius * 0.68, 0.32, 20), rimMat)
    rim.rotation.z = Math.PI / 2
    wheel.add(rim)

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.68, 0.015, 8, 28),
      idx % 2 === 0 ? cyanLedMat : purpleLedMat
    )
    glowRing.rotation.y = Math.PI / 2
    glowRing.position.x = x < 0 ? -0.155 : 0.155
    wheel.add(glowRing)

    const spokeGeo = new THREE.BoxGeometry(0.33, 0.035, radius * 1.24)
    for (let s = 0; s < 5; s++) {
      const spoke = new THREE.Mesh(spokeGeo, paintMat)
      spoke.rotation.x = (s * Math.PI) / 5
      wheel.add(spoke)
    }

    car.add(wheel)
    wheels.push(wheel)
  })

  // Underbody neon glow plane
  const underGlowMat = new THREE.MeshBasicMaterial({
    map: underGlowTex,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const underGlow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 7.2), underGlowMat)
  underGlow.rotation.x = -Math.PI / 2
  underGlow.position.y = 0.03
  car.add(underGlow)

  return { car, wheels }
}

function buildCity(isMobile) {
  const city = new THREE.Group()
  const count = isMobile ? 22 : 44
  const bldgMat = new THREE.MeshStandardMaterial({
    color: 0x070816,
    roughness: 0.4,
    metalness: 0.7,
  })
  const stripColors = [0x00bfff, 0x00ffff, 0x8a2be2]

  for (let i = 0; i < count; i++) {
    const side = i % 2 === 0 ? -1 : 1
    const dist = 10 + (i % 5) * 4.2 + Math.random() * 2.5
    const width = 1.6 + Math.random() * 2.8
    const height = 5 + Math.random() * 19
    const depth = 1.6 + Math.random() * 2.8
    const z = -55 + (i / count) * 85

    const bldg = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), bldgMat)
    bldg.position.set(side * dist, height / 2, z)
    city.add(bldg)

    const neonColor = stripColors[i % stripColors.length]
    const stripMat = new THREE.MeshBasicMaterial({ color: neonColor })
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, height * 0.78, 0.08), stripMat)
    strip.position.set(
      side * dist - side * (width / 2 + 0.02),
      height * 0.48,
      z + depth * 0.35
    )
    city.add(strip)
  }

  return city
}

function SupercarScene({ onError }) {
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
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)

    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x050510, 1)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.25
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x050510)
    scene.fog = new THREE.FogExp2(0x050510, 0.028)

    const envRT = createStudioEnvMap(renderer)
    scene.environment = envRT.texture

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 140)
    camera.position.set(-4.2, 2.0, 6.4)

    // Cinematic lighting rig
    scene.add(new THREE.AmbientLight(0x1f2848, 0.85))

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45)
    keyLight.position.set(-3, 9, 6)
    scene.add(keyLight)

    const cyanRim = new THREE.PointLight(0x00ffff, 3.2, 22)
    cyanRim.position.set(-3.2, 2.4, 3.5)
    scene.add(cyanRim)

    const blueFill = new THREE.PointLight(0x00bfff, 2.6, 24)
    blueFill.position.set(4.5, 2.0, 4.0)
    scene.add(blueFill)

    const purpleBack = new THREE.PointLight(0x8a2be2, 3.6, 24)
    purpleBack.position.set(1.2, 2.6, -5.0)
    scene.add(purpleBack)

    // Textures & reflective road
    const carbonTex = createCarbonTexture()
    const roadTex = createRoadTexture()
    const underGlowTex = createUnderGlowTexture()

    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(80, 120),
      new THREE.MeshStandardMaterial({
        color: 0x090b16,
        map: roadTex,
        metalness: 0.72,
        roughness: 0.24,
      })
    )
    road.rotation.x = -Math.PI / 2
    scene.add(road)

    // Supercar centerpiece positioned to the right on desktop
    const { car, wheels } = buildSupercar(carbonTex, underGlowTex)
    const positionCar = () => {
      const mobile = window.innerWidth < 768
      car.position.set(mobile ? 0 : 2.15, 0, mobile ? -0.6 : 0.1)
      car.scale.setScalar(mobile ? 0.78 : 1.0)
    }
    positionCar()
    car.rotation.y = -0.58
    scene.add(car)

    // Neon city skyline
    const city = buildCity(isMobile)
    scene.add(city)

    // Overhead racing arches
    const arches = []
    const archGeo = new THREE.TorusGeometry(6.2, 0.04, 8, 48, Math.PI)
    const archCount = isMobile ? 5 : 8
    for (let i = 0; i < archCount; i++) {
      const archMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x00bfff : 0x8a2be2,
        transparent: true,
        opacity: i % 2 === 0 ? 0.45 : 0.35,
      })
      const arch = new THREE.Mesh(archGeo, archMat)
      arch.position.set(0, 0, -45 + i * 10)
      scene.add(arch)
      arches.push(arch)
    }

    // Moving neon light trails
    const trailCount = isMobile ? 16 : 30
    const trails = []
    const trailColors = [0x00ffff, 0x00bfff, 0x8a2be2]
    const trailGeo = new THREE.BoxGeometry(0.05, 0.035, 3.6)
    for (let i = 0; i < trailCount; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: trailColors[i % trailColors.length],
        transparent: true,
        opacity: 0.72,
      })
      const trail = new THREE.Mesh(trailGeo, mat)
      const side = i % 2 === 0 ? -1 : 1
      trail.position.set(
        side * (2.8 + Math.random() * 11),
        0.18 + Math.random() * 2.8,
        -50 + Math.random() * 80
      )
      scene.add(trail)
      trails.push({ mesh: trail, speed: 0.35 + Math.random() * 0.45 })
    }

    // Floating digital particles
    const particleCount = isMobile ? 110 : 220
    const particlePositions = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)
    const c1 = new THREE.Color(0x00bfff)
    const c2 = new THREE.Color(0x00ffff)
    const c3 = new THREE.Color(0x8a2be2)

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 32
      particlePositions[i * 3 + 1] = 0.4 + Math.random() * 9.5
      particlePositions[i * 3 + 2] = -36 + Math.random() * 52
      const pick = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3
      particleColors[i * 3] = pick.r
      particleColors[i * 3 + 1] = pick.g
      particleColors[i * 3 + 2] = pick.b
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))
    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.08 : 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Mouse parallax
    let targetMouseX = 0
    let targetMouseY = 0
    let mouseX = 0
    let mouseY = 0
    const handleMove = (event) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const handleResize = () => {
      const mobile = window.innerWidth < 768
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2))
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      positionCar()
    }

    window.addEventListener('resize', handleResize)
    if (!reducedMotion) {
      window.addEventListener('pointermove', handleMove, { passive: true })
    }

    let frame = 0
    let elapsed = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05)
      if (!reducedMotion) {
        elapsed += delta
        mouseX += (targetMouseX - mouseX) * 0.045
        mouseY += (targetMouseY - mouseY) * 0.045

        // Road & arch speed illusion
        roadTex.offset.y -= delta * 0.55
        arches.forEach((arch) => {
          arch.position.z += delta * 11
          if (arch.position.z > 20) arch.position.z -= archCount * 10
        })

        // Light trails
        trails.forEach(({ mesh, speed }) => {
          mesh.position.z += speed
          if (mesh.position.z > 18) mesh.position.z = -52
        })

        // Wheel rotation & subtle car breathing
        wheels.forEach((w) => {
          w.rotation.x += delta * 8.5
        })
        car.rotation.y = -0.58 + Math.sin(elapsed * 0.35) * 0.14 + mouseX * 0.16
        car.position.y = Math.sin(elapsed * 2.2) * 0.015

        // Gentle particle drift
        particles.rotation.y = elapsed * 0.025 + mouseX * 0.08
      }

      const mobile = window.innerWidth < 768
      const baseX = mobile ? 0.0 : -2.9
      const baseY = mobile ? 2.15 : 1.95
      const baseZ = mobile ? 6.6 : 6.1
      camera.position.x = baseX + Math.sin(elapsed * 0.25) * 0.35 + mouseX * 0.65
      camera.position.y = baseY + Math.cos(elapsed * 0.2) * 0.12 - mouseY * 0.35
      camera.position.z = baseZ
      camera.lookAt(mobile ? 0 : 1.15, 0.72, 0)

      renderer.render(scene, camera)
      if (!reducedMotion) {
        frame = requestAnimationFrame(renderFrame)
      }
    }

    renderFrame()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handleMove)

      carbonTex.dispose()
      roadTex.dispose()
      underGlowTex.dispose()
      envRT.dispose()

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose())
          } else {
            obj.material.dispose()
          }
        }
      })

      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [onError])

  return <div className="bg-supercar-canvas" ref={containerRef} />
}

export default SupercarScene
