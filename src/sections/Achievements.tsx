import { motion, useReducedMotion } from 'framer-motion'
import { Binary, Cloud, Lightbulb } from 'lucide-react'
import type { ComponentType } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TiltCard } from '../components/ui/TiltCard'
import { achievements } from '../data/portfolio'

const icons: Record<string, ComponentType<{ size?: number }>> = { cloud: Cloud, bulb: Lightbulb, binary: Binary }
const colors = ['#3b82f6', '#fbbf24', '#34d399']

export function Achievements() {
  const reduce = useReducedMotion()
  return (
    <section id="achievements" className="section-pad">
      <div className="container-x">
        <SectionHeading eyebrow="Achievements" title={<>Milestones &amp; <span className="gradient-text">learning</span></>} />
        <div className="grid gap-5 md:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon] ?? Cloud
            return (
              <Reveal key={a.title} delay={i * 0.1}>
                <TiltCard className="group h-full" glow={`${colors[i]}22`}>
                  <article className="glass glow-border h-full rounded-2xl p-6">
                    <motion.span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl border" style={{ borderColor: `${colors[i]}66`, color: colors[i], background: `${colors[i]}14` }} animate={reduce ? undefined : { y: [0, -5, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}>
                      <Icon size={26} />
                    </motion.span>
                    <h3 className="font-display text-lg font-semibold leading-snug">{a.title}</h3>
                    <p className="mt-3 text-[0.93rem] leading-relaxed" style={{ color: 'var(--muted)' }}>{a.text}</p>
                  </article>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
