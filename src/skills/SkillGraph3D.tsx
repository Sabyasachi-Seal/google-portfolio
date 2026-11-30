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
}

interface GraphScene {
  renderer: THREE.WebGLRenderer
  camera: THREE.PerspectiveCamera
  controls: OrbitControls
  graphNodes: GraphNode3D[]
  edgeObjects: THREE.Line[]
  reset: () => void
  zoom: (direction: 1 | -1) => void
  render: () => void
  suspend: () => void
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
  const sceneRef = useRef<GraphScene | null>(null)
  const scheduleRenderRef = useRef<() => void>(() => undefined)
  const motionAllowedRef = useRef(true)
  const { asteroidActive } = useExperience()
  const [reducedMotion, setSystemReducedMotion] = useState(false)
  const [error, setError] = useState(false)
  const motionAllowed = !reducedMotion
  const visibleNodes = useMemo(
    () =>
      nodes.filter((node) => category === 'All' || node.category === category),
    [category, nodes]
  )
  const selected =
    visibleNodes.find((node) => node.id === selectedId) ?? visibleNodes[0]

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
    if (scene) scene.controls.enableDamping = motionAllowed
    const active =
      !document.hidden && !document.querySelector('[data-asteroid-ui]')
    if (active) scheduleRenderRef.current()
    else sceneRef.current?.suspend()
  }, [motionAllowed, asteroidActive])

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
    mount.appendChild(renderer.domElement)
    renderer.domElement.setAttribute(
      'aria-label',
      'Three-dimensional technology graph. Drag or use arrow keys to rotate. Scroll, pinch, or use plus and minus to zoom. Select a technology from the list below for a text alternative.'
    )
    renderer.domElement.setAttribute('role', 'img')
    renderer.domElement.tabIndex = 0

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2('#0b1423', 0.035)
    const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 120)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = motionAllowedRef.current
    controls.dampingFactor = 0.075
    controls.minDistance = 8
    controls.maxDistance = 60
    controls.maxPolarAngle = Math.PI * 0.87
    controls.target.set(0, 0, 0)
    const reset = () => {
      const distance =
        mount.clientWidth < 480 ? 38 : mount.clientWidth < 800 ? 30 : 25.5
      camera.position.set(0, 6, distance)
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
        graphNodes.push({ ...node, mesh: group })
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
      placeOrbit(byCategory('Projects'), 9.2, 4.4, 1.35)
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
      group.add(label)
      graph.add(group)
      graphNodes.push({ ...central, mesh: group })
      meshes.push(core)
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

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()
    let pointerDown = { x: 0, y: 0 }
    const onPointerDown = (event: PointerEvent) => {
      pointerDown = { x: event.clientX, y: event.clientY }
    }
    const onPointerUp = (event: PointerEvent) => {
      if (
        Math.hypot(
          event.clientX - pointerDown.x,
          event.clientY - pointerDown.y
        ) > 6
      )
        return
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(meshes, false)
      const id = hits[0]?.object.userData.nodeId as string | undefined
      const node = visibleNodes.find((item) => item.id === id)
      if (node) onSelect(node)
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
    renderer.domElement.addEventListener('pointerup', onPointerUp)
    renderer.domElement.addEventListener('keydown', onKeyDown)

    const resize = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, width < 600 ? 1.5 : 2)
      )
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.fov = width < 600 ? 50 : 43
      camera.updateProjectionMatrix()
      scheduleRenderRef.current()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    sceneRef.current = {
      renderer,
      camera,
      controls,
      graphNodes,
      edgeObjects,
      reset,
      zoom,
      render: () => renderer.render(scene, camera),
      suspend: () => {
        cancelAnimationFrame(animationId)
        animationId = 0
      },
    }

    let animationId = 0
    let disposed = false
    let contextLost = false
    let inViewport = true
    const render = () => renderer.render(scene, camera)
    const canAnimate = () =>
      !disposed &&
      !contextLost &&
      inViewport &&
      !document.hidden &&
      !document.querySelector('[data-asteroid-ui]')
    const animate = () => {
      animationId = 0
      if (!canAnimate()) return
      const changed = controls.update()
      if (motionAllowedRef.current) {
        stars.rotation.y += 0.0001
        render()
        animationId = requestAnimationFrame(animate)
      } else if (changed) {
        render()
        animationId = requestAnimationFrame(animate)
      } else render()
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
      controls.dispose()
      sceneRef.current = null
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      renderer.domElement.removeEventListener('pointerup', onPointerUp)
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
  }, [category, edges, onSelect, visibleNodes])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || !selected) return
    const connected = new Set([selected.id])
    scene.edgeObjects.forEach((line) => {
      const edge = line.userData.edge as SkillEdge
      if (edge.from === selected.id) connected.add(edge.to)
      if (edge.to === selected.id) connected.add(edge.from)
      const isConnected = edge.from === selected.id || edge.to === selected.id
      const material = line.material as THREE.LineBasicMaterial
      material.color.set(isConnected ? '#b4d2ff' : '#6081ae')
      material.opacity = isConnected ? 0.82 : focus ? 0.055 : 0.27
    })
    scene.graphNodes.forEach((node) => {
      node.mesh.scale.setScalar(node.id === selected.id ? 1.16 : 1)
      node.mesh.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return
        const material = child.material as THREE.MeshStandardMaterial
        if (!material.emissive) return
        material.transparent = true
        material.opacity = focus && !connected.has(node.id) ? 0.18 : 1
      })
    })
    scene.render()
    if (motionAllowed) scheduleRenderRef.current()
    else sceneRef.current?.suspend()
  }, [focus, selected, motionAllowed])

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
          <span>THREE-DIMENSIONAL STACK</span>
          <h2>Turn the system. Follow the connections.</h2>
        </div>
        <span className={styles.liveBadge}>
          <span /> LIVE 3D
        </span>
      </div>
      <div className={styles.canvas} ref={mountRef} />
      <div className={styles.canvasTools}>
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
        <span>
          <PlaygroundIcon name="reset" size={14} /> Drag or use arrow keys to
          rotate
        </span>
        <span>
          <PlaygroundIcon name="search" size={14} /> Scroll, pinch, or use + / −
          to zoom
        </span>
        <span>
          <PlaygroundIcon name="sparkles" size={14} /> Click a node to inspect
          it
        </span>
      </div>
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
