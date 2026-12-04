import { Float, Line } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import { DbCylinder, Packet, Particles, type V3 } from './shared'

const CLIENT: V3 = [-4.2, 0, 0]
const GATE: V3 = [-2.2, 0, 0]
const SERVERS: V3[] = [[0, 1.5, 0], [0, 0, 0], [0, -1.5, 0]]
const DBS: V3[] = [[2.9, 0.9, 0], [2.9, -0.9, 0]]

function Server({ position, color, animate }: { position: V3; color: string; animate: boolean }) {
  const led = useRef<THREE.MeshBasicMaterial>(null)
  useFrame((s) => {
    if (animate && led.current) led.current.opacity = 0.55 + Math.sin(s.clock.elapsedTime * 3 + position[1]) * 0.45
  })
  return (
    <Float speed={animate ? 1.2 : 0} floatIntensity={animate ? 0.35 : 0} rotationIntensity={0}>
      <group position={position}>
        <mesh>
          <boxGeometry args={[1.5, 0.78, 0.8]} />
          <meshStandardMaterial color="#0d1630" emissive={color} emissiveIntensity={0.12} metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.41]}>
          <planeGeometry args={[1.38, 0.66]} />
          <meshBasicMaterial color="#0a1226" />
        </mesh>
        {[-0.45, -0.15, 0.15].map((x) => (
          <mesh key={x} position={[x, 0.1, 0.42]}>
            <boxGeometry args={[0.2, 0.05, 0.01]} />
            <meshBasicMaterial color={color} toneMapped={false} />
          </mesh>
        ))}
        <mesh position={[0.55, -0.12, 0.42]}>
          <circleGeometry args={[0.055, 16]} />
          <meshBasicMaterial ref={led} color="#34d399" transparent toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}

function Infra({ animate, mobile }: { animate: boolean; mobile: boolean }) {
  const group = useRef<THREE.Group>(null)
  const gate = useRef<THREE.Mesh>(null)
  useFrame((state, dt) => {
    if (!animate) return
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.35, 3, dt)
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * -0.18, 3, dt)
    }
    if (gate.current) gate.current.rotation.y += dt * 0.8
  })

  const lines: [V3, V3][] = [[CLIENT, GATE], ...SERVERS.map((s) => [GATE, s] as [V3, V3]), ...SERVERS.flatMap((s) => DBS.map((d) => [s, d] as [V3, V3]))]
  const s = mobile ? 0.58 : 0.92

  return (
    <group ref={group} scale={s}>
      {/* client */}
      <Float speed={animate ? 1.4 : 0} floatIntensity={animate ? 0.4 : 0} rotationIntensity={0}>
        <group position={CLIENT}>
          <mesh>
            <boxGeometry args={[1.0, 0.7, 0.08]} />
            <meshStandardMaterial color="#0d1630" emissive="#22d3ee" emissiveIntensity={0.3} metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.5, 0]}>
            <boxGeometry args={[0.35, 0.05, 0.2]} />
            <meshStandardMaterial color="#1a2542" />
          </mesh>
        </group>
      </Float>

      {/* auth gateway */}
      <group position={GATE}>
        <mesh ref={gate}>
          <torusGeometry args={[0.75, 0.07, 16, 56]} />
          <meshStandardMaterial color="#2a1a5e" emissive="#8b5cf6" emissiveIntensity={1} />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[0.5, 0.02, 8, 40]} />
          <meshBasicMaterial color="#a78bfa" toneMapped={false} />
        </mesh>
      </group>

      {SERVERS.map((p, i) => (
        <Server key={i} position={p} color={i === 1 ? '#3b82f6' : '#22d3ee'} animate={animate} />
      ))}
      {DBS.map((p, i) => (
        <Float key={i} speed={animate ? 1.1 + i * 0.2 : 0} floatIntensity={animate ? 0.4 : 0} rotationIntensity={0}>
          <DbCylinder position={p} color={i === 0 ? '#34d399' : '#22d3ee'} />
        </Float>
      ))}

      {lines.map(([a, b], i) => (
        <Line key={i} points={[a, b]} color="#3b82f6" lineWidth={1} transparent opacity={0.3} />
      ))}

      {/* request packets (cyan) and response packets (mint) */}
      <Packet points={[CLIENT, GATE]} speed={0.3} animate={animate} />
      {SERVERS.map((s2, i) => (
        <Packet key={`r${i}`} points={[GATE, s2]} speed={0.26} offset={i * 0.33} color="#a78bfa" animate={animate} />
      ))}
      {SERVERS.map((s2, i) => (
        <Packet key={`d${i}`} points={[s2, DBS[i % 2]]} speed={0.24} offset={i * 0.31 + 0.1} color="#34d399" animate={animate} />
      ))}
      {SERVERS.map((s2, i) => (
        <Packet key={`b${i}`} points={[DBS[(i + 1) % 2], s2, GATE, CLIENT]} speed={0.12} offset={i * 0.34} color="#fbbf24" size={0.055} animate={animate} />
      ))}
      <Particles count={mobile ? 70 : 150} spread={[11, 6, 4]} color="#93c5fd" />
    </group>
  )
}

export default function BackendScene({ animate, active, mobile }: { animate: boolean; active: boolean; mobile: boolean }) {
  return (
    <Canvas frameloop={active && animate ? 'always' : 'demand'} dpr={[1, mobile ? 1.25 : 1.5]} camera={{ position: [0, 0, 8], fov: 46 }} gl={{ antialias: !mobile, alpha: true }} aria-hidden>
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 4, 5]} intensity={28} color="#67e8f9" />
      <pointLight position={[-4, -3, 4]} intensity={18} color="#8b5cf6" />
      <Infra animate={animate} mobile={mobile} />
    </Canvas>
  )
}
