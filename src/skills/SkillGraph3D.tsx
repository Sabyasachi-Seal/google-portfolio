import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { useExperience } from 'src/experience/ExperienceContext'
import { PlaygroundIcon } from 'src/playground/Icons'
import { SkillCategory, SkillEdge, SkillNode } from './skillData'
import styles from './SkillGraph3D.module.scss'

interface SkillGraph3DProps {
  nodes: SkillNode[]
  edges: SkillEdge[]
  selectedId: string
  category: 'All' | SkillCategory
  focus: boolean
  onSelect: (node: SkillNode) => void
}

interface GraphNode3D extends SkillNode {
  mesh: THREE.Group
  core: THREE.Mesh
  halo: THREE.Mesh
  label: THREE.Sprite
}

interface GraphScene {
  renderer: THREE.WebGLRenderer
  camera: THREE.PerspectiveCamera
  controls: OrbitControls
  graphNodes: GraphNode3D[]
  edgeObjects: THREE.Line[]
  refreshHighlights: () => void
  reset: () => void
  zoom: (direction: 1 | -1) => void
  render: () => void
  suspend: () => void
  previewNode: (node: SkillNode | null) => void
  setSpinning: (spinning: boolean) => void
  placeHoverPreview: () => void
}

const makeLabel = (text: string, color: string, subtitle: string) => {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 160
  const context = canvas.getContext('2d')!
  context.fillStyle = '#101a2bd9'
  const x = 8
  const y = 8
  const width = 496
  const height = 144
  const radius = 22
  context.beginPath()
  context.moveTo(x + radius, y)
  context.lineTo(x + width - radius, y)
  context.quadraticCurveTo(x + width, y, x + width, y + radius)
  context.lineTo(x + width, y + height - radius)
  context.quadraticCurveTo(
    x + width,
    y + height,
    x + width - radius,
    y + height
  )
  context.lineTo(x + radius, y + height)
  context.quadraticCurveTo(x, y + height, x, y + height - radius)
  context.lineTo(x, y + radius)
  context.quadraticCurveTo(x, y, x + radius, y)
  context.closePath()
  context.fill()
  context.strokeStyle = color
  context.lineWidth = 2
  context.stroke()
  context.fillStyle = '#e8f0ff'
  context.font = '500 35px Arial'
  context.textAlign = 'center'
  context.fillText(text.length > 23 ? `${text.slice(0, 22)}…` : text, 256, 66)
  context.fillStyle = color
  context.font = '22px Arial'
  context.fillText(subtitle, 256, 111)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
    })
  )
  sprite.userData.texture = texture
  sprite.scale.set(2.9, 0.91, 1)
  sprite.renderOrder = 5
  return sprite
}

const SkillGraph3D: React.FC<SkillGraph3DProps> = ({
  nodes,
  edges,
  selectedId,
  category,
  focus,
  onSelect,
}) => {
  const mountRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<GraphScene | null>(null)
  const scheduleRenderRef = useRef<() => void>(() => undefined)
  const motionAllowedRef = useRef(true)
  const spinningRef = useRef(true)
  const hoveredRef = useRef<SkillNode | null>(null)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = (node: SkillNode) => {
    setSpinning(false)
    onSelect(node)
  }
  const { asteroidActive } = useExperience()
  const [reducedMotion, setSystemReducedMotion] = useState(false)
  const [error, setError] = useState(false)
  const [spinning, setSpinning] = useState(true)
  const [hovered, setHovered] = useState<SkillNode | null>(null)
  const [sceneReady, setSceneReady] = useState(0)
  const motionAllowed = !reducedMotion && spinning
  const activeSpin = !reducedMotion && spinning
  const visibleNodes = useMemo(
    () =>
      nodes.filter((node) => category === 'All' || node.category === category),
    [category, nodes]
  )
  const selected =
    visibleNodes.find((node) => node.id === selectedId) ?? visibleNodes[0]
  const selectedRef = useRef(selected)
  const focusRef = useRef(focus)
  selectedRef.current = selected
  focusRef.current = focus

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setSystemReducedMotion(media.matches)
    updatePreference()
    media.addEventListener('change', updatePreference)
    return () => media.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    motionAllowedRef.current = motionAllowed
    const scene = sceneRef.current
    scene?.previewNode(hovered)
    hoveredRef.current = hovered
    scene?.setSpinning(spinning)
    if (scene) scene.controls.enableDamping = !reducedMotion
    const active =
      !document.hidden && !document.querySelector('[data-asteroid-ui]')
    if (active) scheduleRenderRef.current()
    else sceneRef.current?.suspend()
  }, [
    motionAllowed,
    asteroidActive,
    reducedMotion,
    spinning,
    hovered,
    sceneReady,
  ])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    setError(false)
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setError(true)
      return
    }
    renderer.setClearColor('#0b1423')
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)
    renderer.domElement.setAttribute(
      'aria-label',
      'Three-dimensional technology graph. Drag or use arrow keys to rotate on desktop. On touch screens, swipe to scroll, tap to select, or use two fingers to rotate and pinch to zoom. Select a technology from the list below for a text alternative.'
    )
    renderer.domElement.setAttribute('role', 'img')
    renderer.domElement.tabIndex = 0

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2('#0b1423', 0.035)
    const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 120)
    const controls = new OrbitControls(camera, renderer.domElement)
    // Native one-finger page scrolling takes priority over scene gestures.
    renderer.domElement.style.touchAction = 'pan-y'
    controls.enableDamping = !window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    controls.dampingFactor = 0.075
    controls.autoRotate = false
    controls.autoRotateSpeed = 0.7
    controls.minDistance = 8
    controls.maxDistance = 60
    controls.maxPolarAngle = Math.PI * 0.87
    controls.target.set(0, 0, 0)
    const reset = () => {
      const distance = mount.clientWidth < 480 ? 24 : 28
      camera.position.set(0, 8.5, distance)
      controls.target.set(0, 0, 0)
      controls.update()
      scheduleRenderRef.current()
    }
    reset()

    scene.add(new THREE.AmbientLight('#9dbbff', 1.5))
    const keyLight = new THREE.PointLight('#a9caff', 40, 70)
    keyLight.position.set(3, 8, 10)
    scene.add(keyLight)
    const fillLight = new THREE.PointLight('#bd8cff', 20, 50)
    fillLight.position.set(-7, -2, 5)
    scene.add(fillLight)

    const graph = new THREE.Group()
    scene.add(graph)
    const graphNodes: GraphNode3D[] = []
    const meshes: THREE.Object3D[] = []
    const byCategory = (categoryName: SkillCategory) =>
      visibleNodes.filter((node) => node.category === categoryName)
    const placeOrbit = (
      items: SkillNode[],
      radius: number,
      depth: number,
      offset: number
    ) => {
      items.forEach((node, index) => {
        const angle = (index / items.length) * Math.PI * 2 + offset
        const position = new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle * 1.5) * depth,
          Math.sin(angle) * radius
        )
        const group = new THREE.Group()
        group.position.copy(position)
        group.userData.nodeId = node.id
        const material = new THREE.MeshStandardMaterial({
          color: node.color,
          emissive: node.color,
          emissiveIntensity: 0.25,
          roughness: 0.35,
          metalness: 0.1,
        })
        const geometry =
          node.category === 'Projects'
            ? new THREE.BoxGeometry(0.62, 0.62, 0.62)
            : new THREE.IcosahedronGeometry(node.featured ? 0.46 : 0.35, 1)
        const mesh = new THREE.Mesh(geometry, material)
        mesh.userData.nodeId = node.id
        group.add(mesh)
        const label = makeLabel(node.name, node.color, node.category)
        label.position.set(0, 0.74, 0)
        label.userData.nodeId = node.id
        meshes.push(label)
        group.add(label)
        const halo = new THREE.Mesh(
          new THREE.SphereGeometry(node.featured ? 0.59 : 0.46, 20, 16),
          new THREE.MeshBasicMaterial({
            color: node.color,
            transparent: true,
            opacity: 0.07,
            depthWrite: false,
          })
        )
        group.add(halo)
        graph.add(group)
        meshes.push(mesh)
        graphNodes.push({ ...node, mesh: group, core: mesh, halo, label })
      })
    }

    if (category === 'All') {
      placeOrbit(
        byCategory('AI & Agents').filter((node) => node.id !== 'agentic-ai'),
        4.3,
        1.2,
        0
      )
      placeOrbit(
        [
          ...byCategory('Languages'),
          ...byCategory('Cloud & DevOps'),
          ...byCategory('Data & Backend'),
        ],
        7.1,
        2.6,
        0.65
      )
      placeOrbit(byCategory('Projects'), 11.4, 5.4, 1.35)
    } else {
      placeOrbit(
        visibleNodes.filter((node) => node.id !== 'agentic-ai'),
        6,
        2.8,
        0.3
      )
    }

    const central = visibleNodes.find((node) => node.id === 'agentic-ai')
    if (central) {
      const group = new THREE.Group()
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.7, 2),
        new THREE.MeshStandardMaterial({
          color: '#d4b2ff',
          emissive: '#9334e6',
          emissiveIntensity: 0.65,
          roughness: 0.25,
        })
      )
      core.userData.nodeId = central.id
      group.add(core)
      const label = makeLabel(central.name, central.color, central.category)
      label.position.set(0, 1.15, 0)
      label.userData.nodeId = central.id
      meshes.push(label)
      group.add(label)
      graph.add(group)
      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.92, 20, 16),
        new THREE.MeshBasicMaterial({
          color: central.color,
          transparent: true,
          opacity: 0.08,
          depthWrite: false,
        })
      )
      group.add(halo)
      graphNodes.push({ ...central, mesh: group, core, halo, label })
    }

    const positions = new Map(
      graphNodes.map((node) => [node.id, node.mesh.position])
    )
    const edgeObjects: THREE.Line[] = []
    edges
      .filter((edge) => positions.has(edge.from) && positions.has(edge.to))
      .forEach((edge) => {
        const start = positions.get(edge.from)!
        const end = positions.get(edge.to)!
        const midpoint = start.clone().add(end).multiplyScalar(0.5)
        midpoint.y += start.distanceTo(end) * 0.13
        const curve = new THREE.QuadraticBezierCurve3(start, midpoint, end)
        const geometry = new THREE.BufferGeometry().setFromPoints(
          curve.getPoints(20)
        )
        const line = new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({
            color: '#6081ae',
            transparent: true,
            opacity: 0.27,
          })
        )
        line.userData.edge = edge
        graph.add(line)
        edgeObjects.push(line)
      })

    const starGeometry = new THREE.BufferGeometry()
    const starPositions = new Float32Array(450 * 3)
    for (let index = 0; index < starPositions.length; index += 3) {
      starPositions[index] = (Math.random() - 0.5) * 65
      starPositions[index + 1] = (Math.random() - 0.5) * 45
      starPositions[index + 2] = (Math.random() - 0.5) * 65
    }
    starGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3)
    )
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: '#8ab4f8',
        size: 0.035,
        transparent: true,
        opacity: 0.7,
      })
    )
    scene.add(stars)

    // Signals travel between skill nodes; two phases make the network feel alive.
    const traffic = edgeObjects.flatMap((line, index) => {
      const geometry = line.geometry as THREE.BufferGeometry
      const positions = geometry.getAttribute('position')
      const curve = new THREE.CatmullRomCurve3(
        Array.from({ length: positions.count }, (_, point) =>
          new THREE.Vector3().fromBufferAttribute(positions, point)
        )
      )
      const edge = line.userData.edge as SkillEdge
      const source = graphNodes.find((node) => node.id === edge.from)
      const color = source?.color ?? '#8ab4f8'
      return [0, 0.5].map((phase) => {
        const marker = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 8, 6),
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: phase ? 0.55 : 0.95,
          })
        )
        graph.add(marker)
        return {
          marker,
          curve,
          color,
          edge,
          offset: (index * 0.173 + phase) % 1,
        }
      })
    })
    const terrain = new THREE.GridHelper(30, 24, '#365781', '#1d3452')
    const terrainMaterial = terrain.material as THREE.Material
    terrainMaterial.transparent = true
    terrainMaterial.opacity = 0.23
    terrain.position.y = -6
    terrain.rotation.x = 0.17
    scene.add(terrain)

    let pointerDown = { x: 0, y: 0 }
    const touchPoints = new Map<number, { x: number; y: number }>()
    let touchGesture = false
    let touchSelected = false
    let touchLastAngle = 0
    let touchLastDistance = 0
    const touchMetrics = () => {
      const [first, second] = Array.from(touchPoints.values())
      if (!first || !second) return null
      return {
        x: (first.x + second.x) / 2,
        y: (first.y + second.y) / 2,
        angle: Math.atan2(second.y - first.y, second.x - first.x),
        distance: Math.hypot(second.x - first.x, second.y - first.y),
      }
    }
    let hoveredId: string | null = null
    const pick = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect()
      graph.updateMatrixWorld(true)
      camera.updateMatrixWorld(true)
      const candidates: Array<{ node: SkillNode; distance: number }> = []
      const touch = event.pointerType === 'touch'
      const threshold = touch ? 26 : 21
      graphNodes.forEach((node) => {
        const point = node.mesh
          .getWorldPosition(new THREE.Vector3())
          .project(camera)
        const x = rect.left + ((point.x + 1) / 2) * rect.width
        const y = rect.top + ((1 - point.y) / 2) * rect.height
        const distance = (event.clientX - x) ** 2 + (event.clientY - y) ** 2
        if (distance < threshold * threshold)
          candidates.push({ node, distance })
      })
      // The nearest node wins; hit radii can overlap without moving any node.
      return candidates.sort((a, b) => a.distance - b.distance)[0]?.node ?? null
    }
    const onPointerDown = (event: PointerEvent) => {
      pointerDown = { x: event.clientX, y: event.clientY }
      if (event.pointerType !== 'touch') return
      if (touchPoints.size === 0) touchSelected = false
      touchPoints.set(event.pointerId, { x: event.clientX, y: event.clientY })
      // A single finger belongs to native scrolling/tapping, not OrbitControls.
      controls.enabled = false
      setSpinning(false)
      if (touchPoints.size === 2) {
        touchGesture = true
        touchSelected = true
        const metrics = touchMetrics()!
        touchLastAngle = metrics.angle
        touchLastDistance = metrics.distance
      }
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        if (!touchPoints.has(event.pointerId)) return
        touchPoints.set(event.pointerId, { x: event.clientX, y: event.clientY })
        if (touchGesture) {
          if (event.cancelable) event.preventDefault()
          const metrics = touchMetrics()
          if (!metrics) return
          const angleDelta =
            THREE.MathUtils.euclideanModulo(
              metrics.angle - touchLastAngle + Math.PI,
              Math.PI * 2
            ) - Math.PI
          graph.rotation.y += angleDelta
          graph.rotation.x += (metrics.y - pointerDown.y) * 0.002
          graph.rotation.x = THREE.MathUtils.clamp(graph.rotation.x, -0.8, 0.8)
          if (touchLastDistance > 0 && metrics.distance > 0) {
            const offset = camera.position.clone().sub(controls.target)
            const distance = THREE.MathUtils.clamp(
              offset.length() * (touchLastDistance / metrics.distance),
              controls.minDistance,
              controls.maxDistance
            )
            camera.position.copy(
              controls.target
                .clone()
                .add(offset.normalize().multiplyScalar(distance))
            )
            controls.update()
          }
          touchLastAngle = metrics.angle
          touchLastDistance = metrics.distance
          pointerDown = { x: metrics.x, y: metrics.y }
          scheduleRenderRef.current()
        }
        return
      }
      if (event.pointerType !== 'mouse') return
      const node = pick(event)
      const id = node?.id ?? null
      if (id !== hoveredId) {
        hoveredId = id
        setHovered(node)
        renderer.domElement.style.cursor = node ? 'pointer' : 'grab'
      }
    }
    const onPointerLeave = () => {
      hoveredId = null
      setHovered(null)
    }
    const onPointerUp = (event: PointerEvent) => {
      const node = pick(event)
      const tap =
        Math.hypot(
          event.clientX - pointerDown.x,
          event.clientY - pointerDown.y
        ) <= 6
      const tappedId = event.isTrusted
        ? (event as PointerEvent & { pointerId?: number }).pointerId
        : undefined
      const touchDown = touchPoints.get(tappedId ?? -1)
      const touchTap = touchDown
        ? Math.hypot(
            event.clientX - touchDown.x,
            event.clientY - touchDown.y
          ) <= 6
        : false
      if (event.pointerType === 'touch') {
        touchPoints.delete(event.pointerId)
        touchSelected = true
        if (!touchGesture && touchTap && node) {
          touchSelected = false
          onSelectRef.current(node)
        }
        if (touchPoints.size === 0) {
          touchGesture = false
          touchLastAngle = 0
          touchLastDistance = 0
        }
        return
      }
      if (tap && node) onSelectRef.current(node)
    }
    const onPointerCancel = (event: PointerEvent) => {
      touchPoints.delete(event.pointerId)
      touchSelected = true
      if (touchPoints.size === 0) {
        touchGesture = false
        touchLastAngle = 0
        touchLastDistance = 0
      }
    }
    // Native scrolling cancels a single touch. Restore orbit after that gesture.
    const releaseTouch = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !touchSelected) return
      controls.enabled = true
      controls.update()
    }
    const zoom = (direction: 1 | -1) => {
      const offset = camera.position.clone().sub(controls.target)
      const distance = THREE.MathUtils.clamp(
        offset.length() * (direction === 1 ? 0.86 : 1.16),
        controls.minDistance,
        controls.maxDistance
      )
      camera.position.copy(
        controls.target.clone().add(offset.normalize().multiplyScalar(distance))
      )
      controls.update()
      scheduleRenderRef.current()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      const rotations: Record<string, [number, number]> = {
        ArrowLeft: [0, 0.12],
        ArrowRight: [0, -0.12],
        ArrowUp: [0.1, 0],
        ArrowDown: [-0.1, 0],
      }
      const rotation = rotations[event.key]
      if (rotation) {
        event.preventDefault()
        graph.rotation.x += rotation[0]
        graph.rotation.y += rotation[1]
        scheduleRenderRef.current()
      } else if (['+', '=', '-', '0', 'Home'].includes(event.key)) {
        event.preventDefault()
        if (event.key === '0' || event.key === 'Home') reset()
        else zoom(event.key === '-' ? -1 : 1)
      }
    }
    renderer.domElement.addEventListener('pointerdown', onPointerDown)
    renderer.domElement.addEventListener('pointerup', releaseTouch, true)
    renderer.domElement.addEventListener('pointerup', onPointerUp)
    renderer.domElement.addEventListener('pointercancel', releaseTouch, true)
    renderer.domElement.addEventListener('pointercancel', onPointerCancel)
    renderer.domElement.addEventListener('pointermove', onPointerMove, {
      passive: false,
    })
    renderer.domElement.addEventListener('pointerleave', onPointerLeave)
    renderer.domElement.addEventListener('keydown', onKeyDown)
    const onControlStart = () => {
      setSpinning(false)
    }

    controls.addEventListener('start', onControlStart)

    const resize = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, width < 600 ? 1.5 : 2)
      )
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.fov = width < 600 ? 64 : 43
      camera.updateProjectionMatrix()
      scheduleRenderRef.current()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    let animationId = 0
    let disposed = false
    let contextLost = false
    let inViewport = true
    let lastFrame = performance.now()
    let trafficTime = 0
    const render = () => renderer.render(scene, camera)
    const applyHighlights = () => {
      const active = hoveredRef.current ?? selectedRef.current
      const mobileView = mount.clientWidth < 480
      const visibleLabelIds = new Set<string>()
      if (hoveredRef.current) visibleLabelIds.add(active.id)
      else {
        visibleLabelIds.add(active.id)
        const screenLabels = graphNodes
          .filter((node) => node.id !== active.id)
          .map((node) => ({
            node,
            point: node.mesh
              .getWorldPosition(new THREE.Vector3())
              .project(camera),
          }))
          .sort((a, b) => b.point.z - a.point.z)
        const placed: Array<{ x: number; y: number }> = []
        screenLabels.forEach(({ node, point }) => {
          if (visibleLabelIds.size >= (mobileView ? 3 : 7) || point.z > 1)
            return
          if (
            placed.some(
              (other) =>
                Math.abs(other.x - point.x) < 0.22 &&
                Math.abs(other.y - point.y) < 0.11
            )
          )
            return
          visibleLabelIds.add(node.id)
          placed.push(point)
        })
      }
      const connected = new Set([active.id])
      const connectedEdges = new Set<THREE.Line>()
      edgeObjects.forEach((line) => {
        const edge = line.userData.edge as SkillEdge
        if (edge.from === active.id) connected.add(edge.to)
        if (edge.to === active.id) connected.add(edge.from)
        const isConnected = edge.from === active.id || edge.to === active.id
        if (isConnected) connectedEdges.add(line)
        const material = line.material as THREE.LineBasicMaterial
        material.color.set(isConnected ? '#b4d2ff' : '#6081ae')
        material.opacity = isConnected
          ? 0.9
          : focusRef.current || hoveredRef.current
          ? 0.08
          : 0.42
      })
      traffic.forEach((item, index) => {
        const material = item.marker.material as THREE.MeshBasicMaterial
        const lit = connectedEdges.has(edgeObjects[Math.floor(index / 2)])
        material.color.set(lit ? '#ffffff' : item.color)
        item.marker.scale.setScalar(lit ? 1.8 : 1)
      })
      graphNodes.forEach((node) => {
        const isActive = node.id === active.id
        const related = connected.has(node.id)
        node.mesh.scale.setScalar(isActive ? 1.22 : 1)
        const material = node.core.material as THREE.MeshStandardMaterial
        const neuralPulse = motionAllowedRef.current
          ? traffic.reduce((energy, signal, signalIndex) => {
              if (signal.edge.to !== node.id && signal.edge.from !== node.id)
                return energy
              const progress =
                (trafficTime * (0.1 + (signalIndex % 3) * 0.025) +
                  signal.offset) %
                1
              const distance =
                signal.edge.to === node.id ? 1 - progress : progress
              return Math.max(energy, Math.max(0, 1 - distance * 14) * 0.9)
            }, 0)
          : 0
        material.emissiveIntensity = isActive
          ? 1.05
          : related
          ? 0.45 + neuralPulse
          : 0.12 + neuralPulse
        material.transparent = true
        material.opacity = related ? 1 : hoveredRef.current ? 0.16 : 0.88
        const haloMaterial = node.halo.material as THREE.MeshBasicMaterial
        haloMaterial.opacity = isActive ? 0.3 : related ? 0.07 : 0.01
        const labelMaterial = node.label.material as THREE.SpriteMaterial
        labelMaterial.opacity = visibleLabelIds.has(node.id)
          ? 1
          : hoveredRef.current && related
          ? 0.35
          : hoveredRef.current
          ? 0.025
          : 0.42
      })
    }
    const placeHoverPreview = () => {
      const previewElement = previewRef.current
      const node = graphNodes.find((item) => item.id === hoveredRef.current?.id)
      if (!previewElement || !node) return
      const point = node.mesh
        .getWorldPosition(new THREE.Vector3())
        .project(camera)
      const x = ((point.x + 1) / 2) * mount.clientWidth
      const y = ((1 - point.y) / 2) * mount.clientHeight
      const width = Math.min(300, mount.clientWidth - 32)
      const left = Math.max(
        16,
        Math.min(x + 24, mount.clientWidth - width - 16)
      )
      const top = Math.max(105, Math.min(y - 20, mount.clientHeight - 170))
      previewElement.style.left = `${left}px`
      previewElement.style.top = `${top}px`
      previewElement.style.width = `${width}px`
    }
    const previewNode = (node: SkillNode | null) => {
      hoveredRef.current = node
      applyHighlights()
      placeHoverPreview()
      render()
    }
    const setSceneSpinning = (spinning: boolean) => {
      spinningRef.current = spinning
      controls.autoRotate = false
    }
    sceneRef.current = {
      renderer,
      camera,
      controls,
      graphNodes,
      edgeObjects,
      refreshHighlights: applyHighlights,
      reset,
      zoom,
      render,
      previewNode,
      setSpinning: setSceneSpinning,
      placeHoverPreview,
      suspend: () => {
        cancelAnimationFrame(animationId)
        animationId = 0
      },
    }
    setSceneReady((value) => value + 1)
    const canAnimate = () =>
      !disposed &&
      !contextLost &&
      inViewport &&
      !document.hidden &&
      !document.querySelector('[data-asteroid-ui]')
    const animate = () => {
      animationId = 0
      if (!canAnimate()) return
      const now = performance.now()
      const delta = Math.min((now - lastFrame) / 1000, 0.05)
      lastFrame = now
      controls.update(delta)
      if (motionAllowedRef.current) {
        trafficTime += delta
        stars.rotation.y += delta * 0.015
        graph.rotation.y += delta * 0.18
        terrain.rotation.z += delta * 0.018
        traffic.forEach(({ marker, curve, offset }, index) => {
          marker.position.copy(
            curve.getPoint(
              (trafficTime * (0.1 + (index % 3) * 0.025) + offset) % 1
            )
          )
        })
      }
      applyHighlights()
      placeHoverPreview()
      render()
      animationId = requestAnimationFrame(animate)
    }
    const schedule = () => {
      if (canAnimate() && !animationId)
        animationId = requestAnimationFrame(animate)
    }
    const onContextLost = (event: Event) => {
      event.preventDefault()
      contextLost = true
      cancelAnimationFrame(animationId)
      animationId = 0
      setError(true)
    }
    const onContextRestored = () => {
      contextLost = false
      setError(false)
      resize()
      schedule()
    }
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId)
        animationId = 0
      } else schedule()
    }
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting
      if (inViewport) schedule()
      else {
        cancelAnimationFrame(animationId)
        animationId = 0
      }
    })
    intersectionObserver.observe(mount)
    document.addEventListener('visibilitychange', onVisibilityChange)
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      onContextRestored
    )
    controls.addEventListener('change', render)
    applyHighlights()
    traffic.forEach(({ marker, curve, offset }) => {
      marker.position.copy(curve.getPoint(offset))
    })
    scheduleRenderRef.current = schedule
    schedule()

    return () => {
      disposed = true
      cancelAnimationFrame(animationId)
      scheduleRenderRef.current = () => undefined
      sceneRef.current?.suspend()
      observer.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored
      )
      controls.removeEventListener('change', render)
      controls.removeEventListener('start', onControlStart)

      controls.dispose()
      sceneRef.current = null
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerup', releaseTouch, true)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
      renderer.domElement.removeEventListener(
        'pointercancel',
        releaseTouch,
        true
      )
      renderer.domElement.removeEventListener('pointercancel', onPointerCancel)
      renderer.domElement.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave)
      renderer.domElement.removeEventListener('keydown', onKeyDown)
      scene.traverse((object) => {
        if (object instanceof THREE.Sprite) {
          ;(object.userData.texture as THREE.Texture)?.dispose()
        }
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Line ||
          object instanceof THREE.Points ||
          object instanceof THREE.Sprite
        ) {
          // Three.js shares Sprite.geometry across every label and renderer.
          if (!(object instanceof THREE.Sprite)) object.geometry.dispose()
          const material = object.material as THREE.Material | THREE.Material[]
          if (Array.isArray(material))
            material.forEach((item) => item.dispose())
          else material?.dispose()
        }
      })
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [category, edges, visibleNodes])

  useEffect(() => {
    sceneRef.current?.refreshHighlights()
    sceneRef.current?.render()
  }, [focus, selected])

  if (!selected) return null
  const selectedConnections = edges.filter(
    (edge) =>
      (edge.from === selected.id || edge.to === selected.id) &&
      visibleNodes.some(
        (node) => node.id === (edge.from === selected.id ? edge.to : edge.from)
      )
  )

  return (
    <div className={styles.wrapper}>
      <div className={styles.canvasHeader}>
        <div>
          <span>THE CONNECTED NEURAL STACK</span>
          <h2>Follow a thought through the network.</h2>
        </div>
        <span className={styles.liveBadge}>
          <span /> {reducedMotion ? 'STILL' : spinning ? 'SPINNING' : 'PAUSED'}
        </span>
      </div>
      <div className={styles.canvas} ref={mountRef} />
      <div className={styles.canvasTools}>
        <button
          type="button"
          onClick={() => setSpinning((value) => !value)}
          aria-pressed={activeSpin}
          disabled={reducedMotion}
          title={
            reducedMotion
              ? 'Motion is reduced by your device preference'
              : undefined
          }
        >
          <PlaygroundIcon name={activeSpin ? 'pause' : 'play'} size={13} />
          {activeSpin ? 'Pause spin' : 'Resume spin'}
        </button>
        <button type="button" onClick={() => sceneRef.current?.zoom(1)}>
          + Zoom in
        </button>
        <button type="button" onClick={() => sceneRef.current?.zoom(-1)}>
          − Zoom out
        </button>
        <button type="button" onClick={() => sceneRef.current?.reset()}>
          <PlaygroundIcon name="reset" size={13} /> Reset view
        </button>
      </div>
      {error && (
        <div className={styles.fallback} role="status">
          <PlaygroundIcon name="sparkles" size={24} />
          <p>
            Your browser couldn’t start the 3D view. Choose{' '}
            <strong>2D graph</strong> above or use the technology list below.
          </p>
        </div>
      )}
      <div className={styles.instructions}>
        <span className={styles.desktopInstructions}>
          <PlaygroundIcon name="reset" size={14} /> Drag or use arrow keys to
          rotate
        </span>
        <span className={styles.mobileInstructions}>
          <PlaygroundIcon name="reset" size={14} /> Swipe to scroll · two
          fingers to rotate
        </span>
        <span>
          <PlaygroundIcon name="search" size={14} /> Pinch or use + / − to zoom
        </span>
        <span>
          <PlaygroundIcon name="sparkles" size={14} /> Tap a node to inspect it
        </span>
      </div>
      {hovered && (
        <div
          className={styles.hoverPreview}
          ref={previewRef}
          data-node-preview
          role="status"
          aria-live="polite"
        >
          <strong>{hovered.name}</strong>
          <span>{hovered.description}</span>
          <small>Click to pin this technology and its relationships.</small>
        </div>
      )}
      <div className={styles.relationshipPanel} aria-live="polite">
        <div>
          <span className={styles.panelKicker}>SELECTED TECHNOLOGY</span>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
        </div>
        <div className={styles.relationships}>
          <span className={styles.panelKicker}>DIRECT RELATIONSHIPS</span>
          {selectedConnections.map((edge) => {
            const id = edge.from === selected.id ? edge.to : edge.from
            const node = nodes.find((item) => item.id === id)
            if (!node) return null
            return (
              <button
                type="button"
                key={`${edge.from}-${edge.to}`}
                onClick={() => onSelect(node)}
              >
                <span style={{ background: node.color }} />
                <strong>{node.name}</strong>
                <small>{edge.relation}</small>
                <PlaygroundIcon name="arrow" size={12} />
              </button>
            )
          })}
        </div>
      </div>
      <details className={styles.accessibleList}>
        <summary>
          Explore the graph by technology name{' '}
          <PlaygroundIcon name="arrow" size={14} />
        </summary>
        <div className={styles.nodeList}>
          {visibleNodes.map((node) => (
            <button
              type="button"
              key={node.id}
              onClick={() => onSelect(node)}
              aria-pressed={selected.id === node.id}
            >
              <span style={{ background: node.color }} />
              {node.name}
              <small>{node.category}</small>
            </button>
          ))}
        </div>
      </details>
    </div>
  )
}

export default SkillGraph3D
