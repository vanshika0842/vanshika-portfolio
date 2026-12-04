import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useEnv'

/** Subtle cursor glow + ring. Only on devices with a precise pointer. */
export function Cursor() {
  const fine = useFinePointer()
  const reduce = usePrefersReducedMotion()
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 420, damping: 32 })
  const sy = useSpring(y, { stiffness: 420, damping: 32 })
  const [hover, setHover] = useState(false)
  const enabled = fine && !reduce

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('has-custom-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      setHover(!!t?.closest('a, button, [role="button"], input, textarea'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.body.classList.remove('has-custom-cursor')
    }
  }, [enabled, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-9 w-9 rounded-full border border-cyan/60" style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }} animate={{ scale: hover ? 1.7 : 1, opacity: hover ? 0.6 : 0.9 }} transition={{ duration: 0.2 }} />
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[90] h-1.5 w-1.5 rounded-full bg-cyan" style={{ x, y, translateX: '-50%', translateY: '-50%' }} />
    </>
  )
}
