import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Brain, Cog, Database, Globe, KeyRound, Pause, Play, Route, Send } from 'lucide-react'
import { lazy, Suspense, useEffect, useState, type ComponentType } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { backendCapabilities, requestLifecycle } from '../data/portfolio'
import { useIsMobile, useOnScreen, useWebGL } from '../hooks/useEnv'

const BackendScene = lazy(() => import('../components/three/BackendScene'))

const stepIcons: Record<string, ComponentType<{ size?: number }>> = { globe: Globe, route: Route, key: KeyRound, cog: Cog, brain: Brain, db: Database, send: Send }

export function Backend() {
  const reduce = useReducedMotion()
  const mobile = useIsMobile()
  const webgl = useWebGL()
  const [sceneRef, sceneVisible] = useOnScreen<HTMLDivElement>('300px')
  const [mounted, setMounted] = useState(false)
  const [lifeRef, lifeVisible] = useOnScreen<HTMLDivElement>('0px')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (sceneVisible) setMounted(true)
  }, [sceneVisible])

  useEffect(() => {
    if (reduce || !playing || !lifeVisible) return
    const t = setInterval(() => setStep((s) => (s + 1) % requestLifecycle.length), 2400)
    return () => clearInterval(t)
  }, [reduce, playing, lifeVisible])

  const cur = requestLifecycle[step]

  return (
    <section id="backend" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow="Backend engineering" title={<>Where requests become <span className="gradient-text">reliable systems</span></>} lead="Backend development is where I want to go deepest: APIs, authentication, data models and the logic between them." />

        <Reveal>
          <ul className="mb-8 flex flex-wrap justify-center gap-2" aria-label="Backend capabilities">
            {backendCapabilities.map((c) => (
              <li key={c} className="chip">{c}</li>
            ))}
          </ul>
        </Reveal>

        {/* 3D infrastructure */}
        <Reveal>
          <div ref={sceneRef} className="glass glow-border relative h-[340px] overflow-hidden rounded-3xl sm:h-[440px]" data-active="true">
            {webgl && mounted ? (
              <Suspense fallback={null}>
                <BackendScene animate={!reduce} active={sceneVisible} mobile={mobile} />
              </Suspense>
            ) : (
              <div className="grid h-full place-items-center text-sm text-white/40">Backend infrastructure view</div>
            )}
            <ul aria-label="Scene legend" className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.68rem] text-white/55">
              <li><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-cyan" />client request</li>
              <li><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-violet" />auth gateway → services</li>
              <li><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-mint" />database queries</li>
              <li><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-amber-400" />API response</li>
            </ul>
          </div>
        </Reveal>

        {/* API lifecycle */}
        <div ref={lifeRef} className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">API request lifecycle</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">From client request to API response</h3>
            </div>
            {!reduce && (
              <button type="button" onClick={() => setPlaying((p) => !p)} className="btn btn-ghost !py-2 !text-sm" aria-label={playing ? 'Pause lifecycle animation' : 'Play lifecycle animation'}>
                {playing ? <Pause size={15} /> : <Play size={15} />} {playing ? 'Pause' : 'Play'}
              </button>
            )}
          </div>

          <ol className="no-scrollbar flex gap-2 overflow-x-auto pb-3 md:grid md:grid-cols-7 md:overflow-visible">
            {requestLifecycle.map((s, i) => {
              const Icon = stepIcons[s.icon] ?? Globe
              const on = i === step
              const past = i < step
              return (
                <li key={s.step} className="relative min-w-[132px] flex-1 md:min-w-0">
                  <button type="button" onClick={() => { setStep(i); setPlaying(false) }} aria-current={on ? 'step' : undefined} data-active={on} className="glass glow-border flex h-full w-full flex-col items-center gap-2 rounded-2xl px-2 py-4 text-center transition-transform hover:-translate-y-1" style={{ borderColor: on ? 'rgba(34,211,238,0.6)' : undefined, boxShadow: on ? '0 0 34px -12px #22d3ee' : undefined }}>
                    <span className="font-mono text-[0.62rem] text-white/35">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`grid h-11 w-11 place-items-center rounded-full border ${on ? 'border-cyan bg-cyan/15 text-cyan' : past ? 'border-mint/50 text-mint' : 'border-white/15 text-white/50'}`}><Icon size={19} /></span>
                    <span className={`text-[0.78rem] font-medium leading-tight ${on ? 'text-white' : 'text-white/60'}`}>{s.step}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          {/* progress rail with traveling packet */}
          <div aria-hidden className="relative my-3 h-[3px] rounded-full bg-white/10">
            <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan via-electric to-violet" animate={{ width: `${((step + 1) / requestLifecycle.length) * 100}%` }} transition={{ duration: 0.5 }} />
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] items-stretch gap-4 lg:grid-cols-[1fr_1fr]">
            <div className="glass rounded-2xl p-6" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div key={cur.step} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <p className="font-mono text-xs text-cyan">STEP {step + 1} OF {requestLifecycle.length}</p>
                  <h4 className="mt-1 font-display text-xl font-semibold">{cur.step}</h4>
                  <p className="mt-2 text-[0.98rem]" style={{ color: '#b8c2dc' }}>{cur.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="glass overflow-hidden rounded-2xl">
              <div className="border-b border-white/5 px-4 py-2.5 font-mono text-xs text-white/40">Illustrative Express-style flow</div>
              <pre className="overflow-x-auto p-4 font-mono text-[0.78rem] leading-6"><code>
                {[
                  ["router.get('/resource',", 1],
                  ['  authenticate,', 2],
                  ['  controller.handle', 3],
                  [');', 3],
                  ['// service → Prisma / MongoDB → res.json(data)', 5],
                ].map(([line, at]) => (
                  <span key={String(line)} className="block transition-colors duration-300" style={{ color: step + 1 >= (at as number) - 0 && step + 1 <= (at as number) + 1 ? '#67e8f9' : 'rgba(255,255,255,0.45)' }}>{line as string}</span>
                ))}
              </code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
