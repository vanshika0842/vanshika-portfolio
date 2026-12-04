import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Braces, Code2, Database, Layers, Server, Wrench } from 'lucide-react'
import { useState, type ComponentType } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TiltCard } from '../components/ui/TiltCard'
import { projectNames, skillCategories } from '../data/portfolio'

const catIcon: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  frontend: Code2,
  backend: Server,
  data: Database,
  tools: Wrench,
  concepts: Braces,
}
const floaters = [Code2, Server, Database, Layers, Braces, BookOpen]

export function Skills() {
  const reduce = useReducedMotion()
  const [cat, setCat] = useState(skillCategories[0].id)
  const [hover, setHover] = useState<string | null>(null)
  const current = skillCategories.find((c) => c.id === cat) ?? skillCategories[0]
  const focused = current.skills.find((s) => s.name === hover) ?? null

  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      {/* floating technology icons */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {floaters.map((Icon, i) => (
          <motion.span key={i} className="absolute text-white/[0.07]" style={{ left: `${8 + i * 17}%`, top: `${12 + ((i * 37) % 70)}%` }} animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, 8, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}>
            <Icon size={56 + (i % 3) * 14} />
          </motion.span>
        ))}
      </div>

      <div className="container-x relative">
        <SectionHeading eyebrow="Technical skills" title={<>My <span className="gradient-text">skill universe</span></>} lead="The technologies listed on my resume, grouped by role. Hover or focus a skill to see where I have used it." />

        <div role="tablist" aria-label="Skill categories" className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-2 md:justify-center">
          {skillCategories.map((c) => {
            const Icon = catIcon[c.id] ?? Layers
            const on = c.id === cat
            return (
              <button key={c.id} role="tab" aria-selected={on} type="button" onClick={() => { setCat(c.id); setHover(null) }} className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${on ? 'border-transparent text-[#03121a]' : 'border-white/10 bg-white/[0.03] text-white/70 hover:text-white'}`}>
                {on && <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan to-electric" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative flex items-center gap-2"><Icon size={16} />{c.label}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={current.id} role="tabpanel" initial={reduce ? false : { opacity: 0, y: 18, rotateX: -8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={reduce ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.4 }} style={{ perspective: 1000 }}>
            <p className="mb-6 text-center text-sm" style={{ color: 'var(--muted)' }}>{current.blurb}</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
              {current.skills.map((s, i) => (
                <motion.div key={s.name} initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <TiltCard className="group h-full">
                    <button type="button" onMouseEnter={() => setHover(s.name)} onFocus={() => setHover(s.name)} onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)} onClick={() => setHover(s.name)} data-active={hover === s.name} className="glass glow-border flex h-full min-h-[104px] w-full flex-col items-start justify-between rounded-2xl p-4 text-left">
                      <span className="font-mono text-[0.65rem] text-white/35">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[1.02rem] font-semibold leading-snug" style={{ transform: 'translateZ(24px)' }}>{s.name}</span>
                    </button>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* hover description + animated connections to projects */}
        <div className="glass mx-auto mt-8 min-h-[116px] max-w-3xl rounded-2xl p-5" aria-live="polite">
          <AnimatePresence mode="wait">
            {focused ? (
              <motion.div key={focused.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="font-display text-lg font-semibold text-cyan">{focused.name}</p>
                <p className="mt-1 text-[0.95rem]" style={{ color: '#b8c2dc' }}>{focused.description}</p>
                {focused.usedIn.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-white/40">used in</span>
                    {focused.usedIn.map((p, i) => (
                      <motion.a key={p} href="#projects" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 * i }} className="chip hover:border-cyan/50 hover:text-cyan">
                        <span className="h-px w-4 bg-cyan" aria-hidden />
                        {projectNames[p]}
                      </motion.a>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid h-[76px] place-items-center text-sm text-white/40">
                Hover, focus or tap a skill card
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <Reveal className="mt-6 text-center">
          <p className="mx-auto max-w-2xl text-sm text-white/40">Skills are listed as they appear on my resume, with no proficiency scores.</p>
        </Reveal>
      </div>
    </section>
  )
}
