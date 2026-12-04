import { useEffect, useRef } from 'react'
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useEnv'

/** Fixed, lightweight 2D canvas particle network used as the page background. */
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null)
  const mobile = useIsMobile()
  const reduce = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || reduce) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    const count = mobile ? 28 : 60
    const pts = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.00018, vy: (Math.random() - 0.5) * 0.00018 }))
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let running = true
    const link = mobile ? 110 : 150
    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx * 16
        p.y += p.vy * 16
        if (p.x < 0 || p.x > 1) p.vx *= -1
        if (p.y < 0 || p.y > 1) p.vy *= -1
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        ctx.beginPath()
        ctx.fillStyle = 'rgba(120,200,255,0.55)'
        ctx.arc(a.x * w, a.y * h, 1.3, 0, Math.PI * 2)
        ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h)
          if (d < link) {
            ctx.strokeStyle = `rgba(90,150,255,${(1 - d / link) * 0.16})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x * w, a.y * h)
            ctx.lineTo(b.x * w, b.y * h)
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    const onVis = () => {
      running = !document.hidden
      if (running) raf = requestAnimationFrame(draw)
    }
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(draw)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [mobile, reduce])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(900px 600px at 15% 0%, rgba(34,211,238,0.10), transparent 60%), radial-gradient(800px 600px at 90% 25%, rgba(139,92,246,0.12), transparent 60%), radial-gradient(900px 700px at 50% 110%, rgba(59,130,246,0.10), transparent 60%)' }} />
      <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'linear-gradient(rgba(120,150,220,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(120,150,220,0.06) 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 75%)' }} />
      <canvas ref={ref} className="absolute inset-0" />
    </div>
  )
}
