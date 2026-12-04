import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download, Mail, MessageSquare, Rocket } from 'lucide-react'
import { lazy, Suspense, useEffect, useState } from 'react'
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons'
import { Magnetic } from '../components/ui/Magnetic'
import { useIsMobile, useOnScreen, useWebGL } from '../hooks/useEnv'
import { profile } from '../data/portfolio'

const HeroScene = lazy(() => import('../components/three/HeroScene'))

const snippets = [
  { code: "router.post('/auth/login', login)", cls: 'left-[60%] top-[19%]', delay: 0 },
  { code: 'const token = jwt.sign(payload)', cls: 'left-[58%] bottom-[16%]', delay: 1.2 },
  { code: '@app.get("/roadmap")', cls: 'right-[3%] top-[26%]', delay: 0.6 },
  { code: 'model User { id Int @id }', cls: 'right-[4%] bottom-[10%]', delay: 1.8 },
]
const symbols = [
  { s: '{ }', cls: 'left-[62%] top-[30%]' },
  { s: '</>', cls: 'right-[26%] top-[14%]' },
  { s: '=>', cls: 'left-[70%] bottom-[8%]' },
  { s: '[ ]', cls: 'right-[12%] top-[46%]' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const mobile = useIsMobile()
  const webgl = useWebGL()
  const [ref, visible] = useOnScreen<HTMLElement>('0px')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    const t = w.requestIdleCallback ? w.requestIdleCallback(() => setReady(true)) : window.setTimeout(() => setReady(true), 250)
    return () => {
      if (!w.requestIdleCallback) clearTimeout(t)
    }
  }, [])

  const item = (i: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 24 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: 1.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16">
      {/* 3D environment */}
      <div className="absolute inset-0" aria-hidden>
        {webgl && ready && (
          <Suspense fallback={null}>
            <HeroScene animate={!reduce} active={visible} mobile={mobile} />
          </Suspense>
        )}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(4,6,15,0.82),rgba(4,6,15,0.35)_55%,transparent_80%)] md:bg-[radial-gradient(ellipse_at_25%_50%,rgba(4,6,15,0.9),rgba(4,6,15,0.4)_50%,transparent_75%)]" />
      </div>

      {/* floating code + symbols (desktop) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
        {snippets.map((s) => (
          <motion.code key={s.code} className={`glass absolute rounded-lg px-3 py-1.5 font-mono text-[0.72rem] text-cyan/80 ${s.cls}`} animate={reduce ? undefined : { y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}>
            {s.code}
          </motion.code>
        ))}
        {symbols.map((s, i) => (
          <motion.span key={s.s} className={`absolute font-mono text-2xl font-semibold text-violet/50 ${s.cls}`} animate={reduce ? undefined : { y: [0, 10, 0], rotate: [0, 6, 0] }} transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut' }}>
            {s.s}
          </motion.span>
        ))}
      </div>

      <div className="container-x relative z-10">
        <div className="max-w-2xl">
          <motion.p {...item(0)} className="chip mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60" style={{ animation: 'pulse-ring 2s ease-out infinite' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            B.Tech CSE · Expected 2027
          </motion.p>

          <motion.h1 {...item(1)} className="font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-bold leading-[1.02] tracking-tight">
            <span className="block text-white">{profile.name}</span>
            <span className="gradient-text block">{profile.title}</span>
          </motion.h1>

          <motion.p {...item(2)} className="mt-5 font-display text-xl font-medium text-white/90 sm:text-2xl">
            {profile.headline}
          </motion.p>
          <motion.p {...item(3)} className="mt-5 max-w-xl text-[1.02rem] leading-relaxed" style={{ color: 'var(--muted)' }}>
            {profile.intro}
          </motion.p>
          <motion.p {...item(4)} className="mt-3 font-mono text-sm text-cyan">
            {profile.secondary}
          </motion.p>

          <motion.div {...item(5)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn btn-primary">
                <Rocket size={18} aria-hidden /> View My Projects
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resumeFile} download className="btn btn-ghost">
                <Download size={18} aria-hidden /> Download Resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn-ghost">
                <MessageSquare size={18} aria-hidden /> Let&apos;s Connect
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul {...item(6)} className="mt-8 flex items-center gap-3" aria-label="Social links">
            {profile.github && (
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-lg transition hover:border-cyan/50 hover:text-cyan">
                  <GithubIcon />
                </a>
              </li>
            )}
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-lg transition hover:border-cyan/50 hover:text-cyan">
                <LinkedinIcon />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-cyan/50 hover:text-cyan">
                <Mail size={19} aria-hidden />
              </a>
            </li>
            <li className="pl-2 font-mono text-xs text-white/50">{profile.email}</li>
          </motion.ul>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/40 transition hover:text-cyan md:block">
        <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="block">
          <ArrowDown size={22} />
        </motion.span>
      </a>
    </section>
  )
}
