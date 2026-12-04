import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { HTMLAttributes, ReactNode } from 'react'
import { useFinePointer } from '../../hooks/useEnv'

interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'> {
  children: ReactNode
  max?: number
  glow?: string
}

/** 3D tilt card with a cursor-following highlight. Flat on touch / reduced motion. */
export function TiltCard({ children, max = 9, glow = 'rgba(34,211,238,0.16)', className = '', style, ...rest }: Props) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const highlight = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, ${glow}, transparent 60%)`
  const enabled = fine && !reduce

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled) return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    mx.set(px * 100)
    my.set(py * 100)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      {...rest}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ ...style, rotateX: enabled ? rx : 0, rotateY: enabled ? ry : 0, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={`relative ${className}`}
    >
      {enabled && <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: highlight }} />}
      {children}
    </motion.div>
  )
}
