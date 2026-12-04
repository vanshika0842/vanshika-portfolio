import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bell, CalendarClock, CheckCircle2, ExternalLink, Flag, GraduationCap, Layers, Ticket, Trophy, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GithubIcon } from '../components/ui/Icons'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TiltCard } from '../components/ui/TiltCard'
import { projects, type Project } from '../data/portfolio'

/* ---------- workflow pipeline with animated data connections ---------- */
function Workflow({ p }: { p: Project }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    setActive(0)
  }, [p.id])
  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % p.workflow.length), 2200)
    return () => clearInterval(t)
  }, [reduce, paused, p.workflow.length])

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ol className="flex flex-col items-stretch md:flex-row md:items-start">
        {p.workflow.map((w, i) => {
          const on = i === active
          const done = i < active
          return (
            <li key={w.label} className="flex flex-1 flex-col items-center md:flex-row md:items-start">
              <button type="button" onClick={() => { setActive(i); setPaused(true) }} aria-current={on ? 'step' : undefined} className="group flex w-full flex-row items-center gap-3 rounded-xl p-2 text-left md:w-28 md:shrink-0 md:flex-col md:gap-2 md:text-center lg:w-32">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border font-mono text-sm transition-all" style={{ borderColor: on || done ? p.accent : 'rgba(255,255,255,0.15)', background: on ? `${p.accent}26` : 'rgba(255,255,255,0.03)', color: on || done ? p.accent : 'rgba(255,255,255,0.5)', boxShadow: on ? `0 0 24px -4px ${p.accent}` : 'none' }}>
                  {done ? <CheckCircle2 size={18} /> : i + 1}
                </span>
                <span className={`text-[0.8rem] font-medium leading-tight ${on ? 'text-white' : 'text-white/60'}`}>{w.label}</span>
              </button>
              {i < p.workflow.length - 1 && (
                <span aria-hidden className="relative my-0.5 block h-7 w-px shrink-0 bg-white/10 md:mx-0 md:mt-[1.35rem] md:h-px md:w-full md:flex-1" style={{ background: i < active ? `linear-gradient(${p.accent}, ${p.accent2})` : undefined }}>
                  {!reduce && (
                    <>
                      <span className="absolute left-[-2px] h-1.5 w-1.5 rounded-full md:hidden" style={{ background: p.accent, boxShadow: `0 0 10px ${p.accent}`, animation: `packet-y ${1.4 + i * 0.2}s linear infinite` }} />
                      <span className="absolute top-[-2px] hidden h-1.5 w-1.5 rounded-full md:block" style={{ background: p.accent, boxShadow: `0 0 10px ${p.accent}`, animation: `packet-x ${1.6 + i * 0.2}s linear infinite` }} />
                    </>
                  )}
                </span>
              )}
            </li>
          )
        })}
      </ol>
      <AnimatePresence mode="wait">
        <motion.p key={`${p.id}-${active}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-center font-mono text-[0.82rem]" style={{ color: p.accent }}>
          {p.workflow[active].label}: <span className="text-white/70">{p.workflow[active].note}</span>
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

/* ---------- unique animated previews (conceptual illustrations) ---------- */
function NextoraPreview({ p }: { p: Project }) {
  const reduce = useReducedMotion()
  const tiles = [
    { l: 'Exams', I: Flag },
    { l: 'Scholarships', I: GraduationCap },
    { l: 'Internships', I: UserRound },
    { l: 'Certifications', I: Trophy },
  ]
  return (
    <div className="rounded-xl border border-white/10 bg-[#070c1c] p-3.5">
      <div className="mb-3 grid grid-cols-2 gap-2">
        {tiles.map(({ l, I }, i) => (
          <motion.div key={l} className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] p-2.5" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <I size={15} style={{ color: p.accent }} /> <span className="text-xs text-white/75">{l}</span>
          </motion.div>
        ))}
      </div>
      <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-widest text-white/40">Matched to your profile</p>
      {[0, 1, 2].map((i) => (
        <motion.div key={i} className="mb-2 flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] p-2.5" animate={reduce ? undefined : { borderColor: ['rgba(255,255,255,0.05)', `${p.accent}88`, 'rgba(255,255,255,0.05)'] }} transition={{ duration: 3, repeat: Infinity, delay: i * 1 }}>
          <span className="h-7 w-7 shrink-0 rounded-md" style={{ background: `${p.accent}22` }} />
          <span className="flex-1 space-y-1.5">
            <span className="block h-1.5 rounded bg-white/15" style={{ width: `${78 - i * 14}%` }} />
            <span className="block h-1.5 w-1/3 rounded bg-white/8" />
          </span>
          <span className="rounded-full border px-2 py-0.5 font-mono text-[0.6rem]" style={{ borderColor: `${p.accent}66`, color: p.accent }}>Eligible</span>
        </motion.div>
      ))}
      <div className="mt-1 flex items-center gap-2 text-[0.7rem] text-white/45"><CalendarClock size={13} /> Deadline tracking <Bell size={13} className="ml-auto" /></div>
    </div>
  )
}

function IntelliPathPreview({ p }: { p: Project }) {
  const reduce = useReducedMotion()
  const nodes = [
    { x: 40, y: 150, l: 'Goal' },
    { x: 130, y: 90, l: 'Assess' },
    { x: 230, y: 140, l: 'Milestone' },
    { x: 330, y: 70, l: 'Milestone' },
    { x: 420, y: 120, l: 'Complete' },
  ]
  const d = nodes.map((n, i) => `${i === 0 ? 'M' : 'L'}${n.x},${n.y}`).join(' ')
  return (
    <div className="rounded-xl border border-white/10 bg-[#0a0818] p-3">
      <svg viewBox="0 0 460 200" className="w-full" role="img" aria-label="Animated learning roadmap with connected milestones">
        <path d={d} fill="none" stroke={p.accent} strokeOpacity="0.25" strokeWidth="2" />
        <motion.path d={d} fill="none" stroke={p.accent} strokeWidth="2.5" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, repeat: reduce ? 0 : Infinity, repeatDelay: 1.2, ease: 'easeInOut' }} />
        {nodes.map((n, i) => (
          <g key={i}>
            <motion.circle cx={n.x} cy={n.y} r="11" fill="#0a0818" stroke={i % 2 ? p.accent2 : p.accent} strokeWidth="2.5" animate={reduce ? undefined : { r: [10, 13, 10] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }} />
            <circle cx={n.x} cy={n.y} r="4" fill={i % 2 ? p.accent2 : p.accent} />
            <text x={n.x} y={n.y + 30} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.6)" fontFamily="JetBrains Mono, monospace">{n.l}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function CooliePreview({ p }: { p: Project }) {
  const reduce = useReducedMotion()
  const [req, setReq] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setReq((r) => (r + 1) % 3), 2200)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <div className="rounded-xl border border-white/10 bg-[#06120f] p-3.5">
      <div className="mb-3 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-widest text-white/40"><Ticket size={13} /> Availability</div>
      {[0, 1, 2].map((i) => {
        const requested = req === i
        return (
          <motion.div key={i} layout className="mb-2 flex items-center gap-3 rounded-lg border bg-white/[0.03] p-2.5" style={{ borderColor: requested ? `${p.accent}99` : 'rgba(255,255,255,0.06)' }}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: `${p.accent}22` }}><UserRound size={15} style={{ color: p.accent }} /></span>
            <span className="flex-1 space-y-1.5">
              <span className="block h-1.5 w-2/3 rounded bg-white/15" />
              <span className="block h-1.5 w-1/3 rounded bg-white/8" />
            </span>
            <span className="rounded-full px-2.5 py-0.5 font-mono text-[0.62rem] transition-all" style={{ background: requested ? p.accent : 'transparent', color: requested ? '#03150f' : p.accent, border: `1px solid ${p.accent}88` }}>
              {requested ? 'Requested' : 'Available'}
            </span>
          </motion.div>
        )
      })}
      <div className="mt-1 flex items-center gap-2 text-[0.7rem] text-white/45"><Layers size={13} /> Request flows through Express API → MongoDB</div>
    </div>
  )
}

function Preview({ p }: { p: Project }) {
  if (p.id === 'nextora') return <NextoraPreview p={p} />
  if (p.id === 'intellipath') return <IntelliPathPreview p={p} />
  return <CooliePreview p={p} />
}

/* ---------- main section ---------- */
export function Projects() {
  const reduce = useReducedMotion()
  const [id, setId] = useState(projects[0].id)
  const p = projects.find((x) => x.id === id) ?? projects[0]

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow="Featured projects" title={<>Applications I&apos;ve <span className="gradient-text">designed and built</span></>} lead="Three projects from my resume. Each one is shown with its workflow, stack and my contributions." />

        <div role="tablist" aria-label="Projects" className="mb-8 grid gap-3 md:grid-cols-3">
          {projects.map((x) => {
            const on = x.id === id
            return (
              <Reveal key={x.id}>
                <TiltCard className="group" max={5} glow={`${x.accent}22`}>
                  <button type="button" role="tab" aria-selected={on} aria-controls={`panel-${x.id}`} onClick={() => setId(x.id)} data-active={on} className="glass glow-border relative w-full overflow-hidden rounded-2xl p-5 text-left" style={{ borderColor: on ? `${x.accent}66` : undefined }}>
                    <span aria-hidden className="absolute inset-0 opacity-[0.18]" style={{ background: `radial-gradient(circle at 0% 0%, ${x.accent}, transparent 60%)` }} />
                    <span className="relative flex items-start justify-between">
                      <span className="font-mono text-xs" style={{ color: x.accent }}>PROJECT {x.index}</span>
                      <span className="font-mono text-[0.68rem] text-white/45">{x.date}</span>
                    </span>
                    <span className="relative mt-3 block font-display text-xl font-semibold leading-tight">{x.title}</span>
                    <span className="relative mt-1 block text-sm text-white/55">{x.subtitle}</span>
                    {on && <motion.span layoutId="proj-underline" className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${x.accent}, ${x.accent2})` }} />}
                  </button>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article key={p.id} id={`panel-${p.id}`} role="tabpanel" initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -14 }} transition={{ duration: 0.45 }} className="glass relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl" style={{ background: `${p.accent}22` }} />

            <header className="relative mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-[0.2em]" style={{ color: p.accent }}>PROJECT {p.index} / {String(projects.length).padStart(2, '0')}</p>
                <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{p.title}</h3>
                <p className="mt-1 text-white/60">{p.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip"><CalendarClock size={13} /> {p.date}</span>
                {p.repo && (
                  <a className="btn btn-ghost !py-2 !text-sm" href={p.repo} target="_blank" rel="noopener noreferrer"><GithubIcon /> Source</a>
                )}
                {p.live && (
                  <a className="btn btn-ghost !py-2 !text-sm" href={p.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Live</a>
                )}
              </div>
            </header>

            <div className="relative mb-9">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white/40">System workflow</p>
              <Workflow p={p} />
            </div>

            <div className="relative grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="text-[1.02rem] leading-relaxed" style={{ color: '#c4cde6' }}>{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
                  {p.stack.map((s) => (
                    <li key={s} className="chip" style={{ borderColor: `${p.accent}44` }}>{s}</li>
                  ))}
                </ul>
                <h4 className="mb-3 mt-8 font-mono text-xs uppercase tracking-[0.18em] text-white/40">Key contributions</h4>
                <ul className="space-y-3">
                  {p.contributions.map((c, i) => (
                    <motion.li key={c} initial={reduce ? false : { opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="flex gap-3 text-[0.95rem]" style={{ color: '#b8c2dc' }}>
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: p.accent }} aria-hidden />
                      {c}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-white/40">Interface concept</p>
                  <Preview p={p} />
                  <p className="mt-2 text-xs text-white/30">Conceptual illustration, not a screenshot.</p>
                </div>
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-white/40">Technical architecture</p>
                  <ul className="space-y-1.5">
                    {p.architecture.map((a, i) => (
                      <li key={a.layer} className="relative flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-4 py-2.5 text-sm" style={{ marginLeft: i * 6, marginRight: i * 6 }}>
                        <span className="text-white/55">{a.layer}</span>
                        <span className="font-mono text-[0.78rem]" style={{ color: p.accent }}>{a.tech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  )
}
