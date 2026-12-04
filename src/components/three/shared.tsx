import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export type V3 = [number, number, number]

/** A glowing data packet that travels along a polyline of waypoints. */
export function Packet({ points, speed = 0.22, offset = 0, color = '#22d3ee', size = 0.07, animate }: { points: V3[]; speed?: number; offset?: number; color?: string; size?: number; animate: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  const curve = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>()
    for (let i = 0; i < points.length - 1; i++) {
      path.add(new THREE.LineCurve3(new THREE.Vector3(...points[i]), new THREE.Vector3(...points[i + 1])))
    }
    return path
  }, [points])

  useFrame((state) => {
    if (!ref.current) return
    const t = animate ? (state.clock.elapsedTime * speed + offset) % 1 : offset % 1
    ref.current.position.copy(curve.getPointAt(t))
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  )
}

/** Glowing database cylinder with stacked rings. */
export function DbCylinder({ position, color = '#34d399', scale = 1 }: { position: V3; color?: string; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <cylinderGeometry args={[0.42, 0.42, 0.95, 28, 1, true]} />
        <meshStandardMaterial color="#0b1b24" emissive={color} emissiveIntensity={0.18} metalness={0.6} roughness={0.35} side={THREE.DoubleSide} transparent opacity={0.9} />
      </mesh>
      {[-0.32, 0, 0.32].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.425, 0.014, 8, 40]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, 0.475, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.42, 28]} />
        <meshBasicMaterial color={color} transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

/** Soft particle cloud. Seeded so server and re-renders stay stable. */
export function Particles({ count, spread, color = '#7dd3fc', size = 0.025 }: { count: number; spread: V3; color?: string; size?: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    let seed = 7
    const rnd = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rnd() - 0.5) * spread[0]
      arr[i * 3 + 1] = (rnd() - 0.5) * spread[1]
      arr[i * 3 + 2] = (rnd() - 0.5) * spread[2]
    }
    return arr
  }, [count, spread])
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={size} sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  )
}
