import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUp, Database, Globe, KeyRound, Layers, Server } from 'lucide-react'
import { useState, type ComponentType } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { archLayers } from '../data/portfolio'

const icons: Record<string, ComponentType<{ size?: number; style?: React.CSSProperties }>> = {
  frontend: Globe,
  api: Layers,
  auth: KeyRound,
  backend: Server,
  database: Database,
}

export function Architecture() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(archLayers[0].id)
  const layer = archLayers.find((l) => l.id === sel) ?? archLayers[0]
  const idx = archLayers.findIndex((l) => l.id === sel)

  return (
    <section id="architecture" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow="Full stack engineering" title={<>How I <span className="gradient-text">build applications</span></>} lead="The layers I work across, from the interface to the database. Hover, focus or tap any layer to see its purpose." />

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[1fr_0.8fr]">
          <Reveal>
            <div className="relative">
              {/* data-flow rail */}
              <div aria-hidden className="absolute bottom-6 left-[2.1rem] top-6 w-px bg-gradient-to-b from-cyan/40 via-violet/40 to-mint/40">
                {!reduce && [0, 1, 2].map((i) => (
                  <span key={i} className="absolute left-[-3px] h-[7px] w-[7px] rounded-full bg-cyan shadow-[0_0_12px_#22d3ee]" style={{ animation: `packet-y 3.6s linear ${i * 1.2}s infinite` }} />
                ))}
              </div>

              <ul className="relative space-y-3">
                {archLayers.map((l, i) => {
                  const Icon = icons[l.id] ?? Layers
                  const on = l.id === sel
                  return (
                    <li key={l.id}>
                      <button type="button" onMouseEnter={() => setSel(l.id)} onFocus={() => setSel(l.id)} onClick={() => setSel(l.id)} aria-pressed={on} data-active={on} className="glass glow-border group flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-transform duration-300 hover:translate-x-1.5" style={{ borderColor: on ? `${l.color}66` : undefined, boxShadow: on ? `0 0 38px -14px ${l.color}` : undefined }}>
                        <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-xl border bg-ink" style={{ borderColor: `${l.color}77` }}>
                          <Icon size={22} style={{ color: l.color }} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2 font-mono text-[0.68rem] text-white/40">LAYER {String(i + 1).padStart(2, '0')}</span>
                          <span className="block font-display text-lg font-semibold">{l.label}</span>
                          <span className="mt-1 block truncate text-sm text-white/55">{l.tech.join(' · ')}</span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
            <p className="mt-4 flex items-center justify-center gap-4 font-mono text-xs text-white/40">
              <span className="flex items-center gap-1.5"><ArrowDown size={13} className="text-cyan" /> request</span>
              <span className="flex items-center gap-1.5"><ArrowUp size={13} className="text-mint" /> response</span>
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <div className="glass glow-border relative overflow-hidden rounded-3xl p-6 sm:p-8" data-active="true" aria-live="polite">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl transition-colors duration-500" style={{ background: `${layer.color}30` }} />
              <AnimatePresence mode="wait">
                <motion.div key={layer.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="relative">
                  <p className="font-mono text-xs tracking-[0.2em]" style={{ color: layer.color }}>LAYER {String(idx + 1).padStart(2, '0')}</p>
                  <h3 className="mt-2 font-display text-3xl font-bold">{layer.label}</h3>
                  <p className="mt-4 text-[1.02rem] leading-relaxed" style={{ color: '#b8c2dc' }}>{layer.purpose}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {layer.tech.map((t) => (
                      <span key={t} className="chip" style={{ borderColor: `${layer.color}55`, color: layer.color }}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
