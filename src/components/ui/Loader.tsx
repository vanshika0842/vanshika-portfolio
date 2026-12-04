import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Loader() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (reduce) {
      setDone(true)
      return
    }
    const start = performance.now()
    const total = 1300
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total)
      setN(Math.round(p * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 200)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl border border-cyan/30 bg-panel font-mono text-lg text-cyan shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)]"
            >
              &lt;VS/&gt;
            </motion.div>
            <div className="mx-auto h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-cyan via-electric to-violet" style={{ width: `${n}%` }} />
            </div>
            <p className="mt-4 font-mono text-xs tracking-[0.25em] text-white/50">INITIALIZING {n}%</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
