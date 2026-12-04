import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { about } from '../data/portfolio'

const lines: [string, string][] = [
  ['role', "'Full Stack Developer'"],
  ['focus', "'Backend Engineering'"],
  ['frontend', "['React.js', 'TypeScript', 'Tailwind CSS']"],
  ['backend', "['Node.js', 'Express.js', 'FastAPI']"],
  ['databases', "['PostgreSQL', 'MongoDB']"],
  ['learning', "['AI / ML', 'Generative AI']"],
  ['education', "'B.Tech CSE, 2027'"],
]

export function About() {
  const reduce = useReducedMotion()
  return (
    <section id="about" className="section-pad">
      <div className="container-x">
        <SectionHeading eyebrow="About me" title={<>Practical software, <span className="gradient-text">built end to end</span></>} />

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed" >
            {about.paragraphs.map((p) => (
              <p key={p} style={{ color: '#b8c2dc' }}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass glow-border overflow-hidden rounded-2xl" data-active="true">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-white/40">developer.profile.ts</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[0.82rem] leading-7">
                <code>
                  <span className="text-violet">const</span> <span className="text-cyan">vanshika</span> = {'{'}
                  {'\n'}
                  {lines.map(([k, v], i) => (
                    <motion.span key={k} className="block" initial={reduce ? false : { opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.1 }}>
                      {'  '}
                      <span className="text-white/80">{k}</span>: <span className="text-mint">{v}</span>,
                    </motion.span>
                  ))}
                  {'}'}
                </code>
              </pre>
            </div>
          </Reveal>
        </div>

        {/* Journey timeline */}
        <div className="mt-20">
          <Reveal>
            <h3 className="mb-8 text-center font-mono text-xs uppercase tracking-[0.2em] text-white/50">Developer journey</h3>
          </Reveal>
          <div className="relative">
            <motion.div aria-hidden className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan via-electric to-violet md:left-0 md:top-5 md:h-px md:w-full md:origin-left" initial={reduce ? false : { scaleY: 0, scaleX: 1 }} whileInView={{ scaleY: 1, scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut' }} />
            <ol className="grid gap-8 md:grid-cols-5 md:gap-4">
              {about.timeline.map((t, i) => (
                <Reveal as="li" key={t.label} delay={i * 0.1} className="relative pl-12 md:pl-0 md:pt-12">
                  <span className="absolute left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan bg-ink shadow-[0_0_14px_rgba(34,211,238,0.7)] md:left-0 md:top-[13px]" />
                  <p className="font-mono text-xs text-cyan">{t.when}</p>
                  <p className="mt-1 font-display text-base font-semibold">{t.label}</p>
                  <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>{t.note}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
