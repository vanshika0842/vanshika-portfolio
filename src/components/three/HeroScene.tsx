import { Float, Line } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { DbCylinder, Packet, Particles, type V3 } from './shared'

interface Props {
  animate: boolean
  active: boolean
  mobile: boolean
}

const NODES: V3[] = [
  [-1.9, 1.5, -0.6], [-0.9, 0.7, 0.8], [0.2, 1.9, -0.4], [1.5, 0.9, 0.5], [2.4, 1.9, -0.8],
  [-2.2, -0.4, 0.2], [-0.5, -0.5, -0.9], [0.9, -0.2, 0.9], [2.2, -0.5, -0.2], [-1.2, -1.8, 0.6], [0.4, -1.7, -0.5], [1.9, -1.9, 0.7],
]
const EDGES: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 6], [2, 6], [3, 7], [5, 1], [6, 7], [7, 8], [3, 8], [5, 9], [6, 10], [7, 10], [8, 11], [9, 10], [10, 11], [0, 5]]

function World({ animate, mobile }: { animate: boolean; mobile: boolean }) {
  const group = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const { viewport } = useThree()
  const edgePoints = useMemo(() => EDGES.map(([a, b]) => [NODES[a], NODES[b]] as [V3, V3]), [])

  useFrame((state, dt) => {
    if (!animate) return
    if (group.current) {
      const tx = state.pointer.y * -0.22
      const ty = state.pointer.x * 0.35 + state.clock.elapsedTime * 0.06
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, tx, 3, dt)
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, ty, 3, dt)
    }
    if (core.current) {
      core.current.rotation.x += dt * 0.35
      core.current.rotation.y += dt * 0.5
    }
  })

  // Shift the scene right on wide screens so it sits next to the hero copy.
  const offsetX = mobile ? 0 : viewport.width * 0.275
  const s = mobile ? 0.62 : 0.72 * Math.min(1, viewport.width / 10.2)

  return (
    <group position={[offsetX, mobile ? 0.9 : 0, 0]} scale={s}>
      <group ref={group}>
        {/* core structure */}
        <mesh ref={core}>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshStandardMaterial color="#0c1c3a" emissive="#3b82f6" emissiveIntensity={0.5} wireframe />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#67e8f9" emissive="#22d3ee" emissiveIntensity={1.4} />
        </mesh>

        {/* network */}
        {NODES.map((p, i) => (
          <Float key={i} speed={animate ? 1.2 : 0} rotationIntensity={0} floatIntensity={animate ? 0.5 : 0}>
            <mesh position={p}>
              <sphereGeometry args={[i % 3 === 0 ? 0.11 : 0.075, 16, 16]} />
              <meshBasicMaterial color={i % 4 === 0 ? '#8b5cf6' : '#22d3ee'} toneMapped={false} />
            </mesh>
          </Float>
        ))}
        {edgePoints.map((pts, i) => (
          <Line key={i} points={pts} color="#3b82f6" lineWidth={1} transparent opacity={0.35} />
        ))}
        {edgePoints.slice(0, mobile ? 6 : 12).map((pts, i) => (
          <Packet key={i} points={pts} speed={0.18 + (i % 4) * 0.05} offset={i * 0.17} color={i % 3 === 0 ? '#a78bfa' : '#67e8f9'} animate={animate} />
        ))}

        {/* database cylinders */}
        <Float speed={animate ? 1.4 : 0} floatIntensity={animate ? 0.6 : 0} rotationIntensity={0}>
          <DbCylinder position={[-2.6, -1.0, 0.4]} color="#34d399" scale={0.9} />
        </Float>
        <Float speed={animate ? 1.1 : 0} floatIntensity={animate ? 0.6 : 0} rotationIntensity={0}>
          <DbCylinder position={[2.9, -0.9, -0.2]} color="#22d3ee" scale={0.8} />
        </Float>

        {/* geometric structures */}
        <Float speed={animate ? 1.6 : 0} rotationIntensity={animate ? 1.2 : 0} floatIntensity={animate ? 1 : 0}>
          <mesh position={[-2.7, 2.1, 0]}>
            <torusKnotGeometry args={[0.32, 0.09, 80, 10]} />
            <meshStandardMaterial color="#1a1040" emissive="#8b5cf6" emissiveIntensity={0.7} metalness={0.7} roughness={0.3} />
          </mesh>
        </Float>
        <Float speed={animate ? 1.3 : 0} rotationIntensity={animate ? 1.5 : 0} floatIntensity={animate ? 1 : 0}>
          <mesh position={[3.0, 1.4, 0.4]}>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial color="#0a1a2e" emissive="#22d3ee" emissiveIntensity={0.35} wireframe />
          </mesh>
        </Float>
        <Float speed={animate ? 1.0 : 0} rotationIntensity={animate ? 1 : 0} floatIntensity={animate ? 1.2 : 0}>
          <mesh position={[0.2, -2.5, 0.3]} rotation={[0.6, 0.4, 0]}>
            <torusGeometry args={[0.38, 0.05, 12, 40]} />
            <meshBasicMaterial color="#3b82f6" toneMapped={false} />
          </mesh>
        </Float>
      </group>
      <Particles count={mobile ? 110 : 260} spread={[11, 7, 6]} />
    </group>
  )
}

export default function HeroScene({ animate, active, mobile }: Props) {
  return (
    <Canvas
      frameloop={active && animate ? 'always' : 'demand'}
      dpr={[1, mobile ? 1.25 : 1.6]}
      camera={{ position: [0, 0, 7.2], fov: 48 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={30} color="#67e8f9" />
      <pointLight position={[-5, -2, 3]} intensity={22} color="#8b5cf6" />
      <World animate={animate} mobile={mobile} />
    </Canvas>
  )
}
