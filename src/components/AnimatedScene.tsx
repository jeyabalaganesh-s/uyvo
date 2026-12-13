import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import { BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, Group, MathUtils, Mesh, Vector3 } from 'three'
import { useReducedMotion } from 'framer-motion'

type RibbonProps = {
  points: [number, number, number][]
  width: number
  color: string
  phase: number
  mobile: boolean
  reduced: boolean
}

function makeRibbon(points: [number, number, number][], width: number, mobile: boolean) {
  const curve = new CatmullRomCurve3(points.map(point => new Vector3(...point)), false, 'catmullrom', 0.45)
  const segments = mobile ? 72 : 128
  const across = mobile ? 5 : 8
  const frames = curve.computeFrenetFrames(segments, false)
  const positions: number[] = []
  const indices: number[] = []

  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const center = curve.getPointAt(t)
    const widthEase = 0.72 + 0.28 * Math.sin(Math.PI * t)
    for (let j = 0; j <= across; j++) {
      const side = (j / across) * 2 - 1
      const foldedDepth = Math.sin((j / across) * Math.PI) * 0.065
      const point = center.clone()
        .addScaledVector(frames.binormals[i], side * width * widthEase)
        .addScaledVector(frames.normals[i], foldedDepth)
      positions.push(point.x, point.y, point.z)
      if (i < segments && j < across) {
        const a = i * (across + 1) + j
        const b = a + across + 1
        indices.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function Ribbon({ points, width, color, phase, mobile, reduced }: RibbonProps) {
  const group = useRef<Group>(null)
  const geometry = useMemo(() => makeRibbon(points, width, mobile), [points, width, mobile])

  useFrame(({ clock }) => {
    if (reduced || !group.current) return
    const t = clock.getElapsedTime() + phase
    group.current.rotation.y = Math.sin(t * 0.18) * 0.055
    group.current.rotation.z = Math.sin(t * 0.24) * 0.025
    group.current.position.y = Math.sin(t * 0.35) * 0.035
  })

  return (
    <group ref={group}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.34} metalness={0.08} side={DoubleSide} />
      </mesh>
    </group>
  )
}

function OrbitingElements({ mobile, reduced }: { mobile: boolean; reduced: boolean }) {
  const orbit = useRef<Group>(null)
  const first = useRef<Mesh>(null)
  const second = useRef<Mesh>(null)
  const third = useRef<Mesh>(null)

  useFrame(({ clock }) => {
    if (reduced) return
    const t = clock.getElapsedTime()
    if (orbit.current) orbit.current.rotation.y = t * 0.13
    if (first.current) first.current.position.y = 1.65 + Math.sin(t * 0.55) * 0.13
    if (second.current) second.current.position.x = -1.75 + Math.sin(t * 0.42 + 1.5) * 0.12
    if (third.current) third.current.rotation.x = t * 0.22
  })

  return (
    <group ref={orbit}>
      <mesh ref={first} position={[1.8, 1.65, 0.25]} castShadow>
        <icosahedronGeometry args={[0.14, 1]} />
        <meshStandardMaterial color="#2563eb" roughness={0.36} />
      </mesh>
      <mesh ref={second} position={[-1.75, -0.5, 0.35]} castShadow>
        <sphereGeometry args={[0.105, mobile ? 12 : 20, mobile ? 12 : 20]} />
        <meshStandardMaterial color="#071f3b" roughness={0.32} />
      </mesh>
      {!mobile && (
        <mesh ref={third} position={[0.05, 1.5, -0.7]} castShadow>
          <octahedronGeometry args={[0.095, 0]} />
          <meshStandardMaterial color="#123b8a" roughness={0.32} />
        </mesh>
      )}
    </group>
  )
}

function Sculpture({ reduced }: { reduced: boolean }) {
  const sculpture = useRef<Group>(null)
  const { size } = useThree()
  const mobile = size.width < 600

  useFrame(({ pointer, clock }) => {
    if (!sculpture.current) return
    const t = clock.getElapsedTime()
    const idle = reduced ? 0 : t * 0.045
    sculpture.current.rotation.y = MathUtils.lerp(sculpture.current.rotation.y, idle + pointer.x * 0.12, 0.035)
    sculpture.current.rotation.x = MathUtils.lerp(sculpture.current.rotation.x, (reduced ? 0 : Math.sin(t * 0.16) * 0.025) - pointer.y * 0.07, 0.035)
  })

  return (
    <group ref={sculpture} scale={mobile ? 0.78 : 1}>
      <Ribbon
        points={[[-2.25, -0.95, 0.05], [-1.65, -0.12, 0.48], [-1.08, 0.92, 0.3], [-0.28, 1.18, -0.15], [0.38, 0.42, -0.48], [0.98, -0.5, -0.25], [1.72, -0.65, 0.2], [2.28, 0.2, 0.48]]}
        width={mobile ? 0.22 : 0.28}
        color="#071f3b"
        phase={0}
        mobile={mobile}
        reduced={reduced}
      />
      <Ribbon
        points={[[-1.92, 0.74, -0.35], [-1.1, 0.14, -0.48], [-0.4, -0.74, -0.15], [0.28, -1.02, 0.38], [1.05, -0.42, 0.48], [1.36, 0.5, 0.1], [0.68, 1.04, -0.35], [-0.2, 0.65, -0.42], [-1.05, -0.05, 0.12]]}
        width={mobile ? 0.19 : 0.24}
        color="#123b8a"
        phase={1.8}
        mobile={mobile}
        reduced={reduced}
      />
      {!mobile && (
        <Ribbon
          points={[[-1.65, -0.9, -0.5], [-0.95, -1.12, -0.2], [-0.04, -0.45, 0.5], [0.78, 0.42, 0.55], [1.35, 1.0, -0.05], [1.95, 0.65, -0.45]]}
          width={0.16}
          color="#1e4fa0"
          phase={3.1}
          mobile={mobile}
          reduced={reduced}
        />
      )}
      <OrbitingElements mobile={mobile} reduced={reduced} />
    </group>
  )
}

function CameraParallax({ reduced }: { reduced: boolean }) {
  useFrame(({ camera, pointer, clock }) => {
    if (reduced) return
    const t = clock.getElapsedTime()
    camera.position.x = MathUtils.lerp(camera.position.x, pointer.x * 0.34 + Math.sin(t * 0.12) * 0.04, 0.025)
    camera.position.y = MathUtils.lerp(camera.position.y, pointer.y * 0.2 + Math.sin(t * 0.15) * 0.025, 0.025)
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function AnimatedScene() {
  const reduceMotion = useReducedMotion()
  return (
    <div className="scene-wrap" aria-label="Interactive flowing 3D ribbon sculpture in navy and royal blue">
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 8], fov: 37 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}>
        <ambientLight intensity={1.25} />
        <hemisphereLight args={['#ffffff', '#dce4ef', 1.1]} />
        <directionalLight position={[3, 5, 6]} intensity={2.2} castShadow shadow-mapSize={[512, 512]} />
        <directionalLight position={[-4, 1, -3]} intensity={0.65} color="#dce6f6" />
        <Suspense fallback={null}>
          <Sculpture reduced={!!reduceMotion} />
          <CameraParallax reduced={!!reduceMotion} />
        </Suspense>
      </Canvas>
      <div className="scene-caption"><span>IDEAS, IN MOTION</span><span>01 — 04</span></div>
    </div>
  )
}
