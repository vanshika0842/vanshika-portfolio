import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { education } from '../data/portfolio'

export function Education() {
  const reduce = useReducedMotion()
  return (
    <section id="education" className="section-pad">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title={<>Academic <span className="gradient-text">foundation</span></>} />
        <div className="relative mx-auto max-w-3xl">
          <motion.div aria-hidden className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-cyan via-electric to-violet/20" initial={reduce ? false : { scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut' }} />
          <ol className="space-y-6">
            {education.map((e, i) => (
              <Reveal as="li" key={e.level} delay={i * 0.12} className="relative pl-16">
                <span className={`absolute left-0 top-3 grid h-10 w-10 place-items-center rounded-full border bg-ink ${e.current ? 'border-cyan text-cyan shadow-[0_0_24px_-2px_rgba(34,211,238,0.7)]' : 'border-white/20 text-white/50'}`}>
                  <GraduationCap size={18} />
                </span>
                <div className="glass rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{e.level}</h3>
                    <span className="chip">{e.when}</span>
                  </div>
                  <p className="mt-1 text-white/65">{e.school}</p>
                  <p className={`mt-2 font-mono text-sm ${e.current ? 'text-cyan' : 'text-white/55'}`}>{e.score}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
