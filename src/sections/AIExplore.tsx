import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { aiTraining } from '../data/portfolio'

const layers = [3, 5, 5, 3]

function NeuralNet() {
  const reduce = useReducedMotion()
  const { nodes, edges } = useMemo(() => {
    const W = 420
    const H = 260
    const nodes = layers.flatMap((n, li) =>
      Array.from({ length: n }, (_, i) => ({ id: `${li}-${i}`, li, x: 40 + (li * (W - 80)) / (layers.length - 1), y: (H / (n + 1)) * (i + 1) })),
    )
    const edges: { a: (typeof nodes)[number]; b: (typeof nodes)[number]; k: number }[] = []
    let k = 0
    for (let li = 0; li < layers.length - 1; li++) {
      for (const a of nodes.filter((n) => n.li === li)) for (const b of nodes.filter((n) => n.li === li + 1)) edges.push({ a, b, k: k++ })
    }
    return { nodes, edges }
  }, [])

  return (
    <svg viewBox="0 0 420 260" className="w-full" role="img" aria-label="Decorative neural network with interconnected nodes">
      {edges.map(({ a, b, k }) => (
        <motion.line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#8b5cf6" strokeWidth="0.8" initial={{ strokeOpacity: 0.12 }} animate={reduce ? undefined : { strokeOpacity: [0.1, 0.5, 0.1] }} transition={{ duration: 3.2, repeat: Infinity, delay: (k % 9) * 0.25 + a.li * 0.5 }} />
      ))}
      {nodes.map((n) => (
        <motion.circle key={n.id} cx={n.x} cy={n.y} r="6" fill="#0b1224" stroke={n.li % 2 ? '#22d3ee' : '#a78bfa'} strokeWidth="1.8" animate={reduce ? undefined : { scale: [1, 1.25, 1] }} style={{ transformOrigin: `${n.x}px ${n.y}px` }} transition={{ duration: 2.6, repeat: Infinity, delay: n.li * 0.5 + (n.y % 5) * 0.1 }} />
      ))}
    </svg>
  )
}

export function AIExplore() {
  return (
    <section id="ai" className="section-pad relative">
      <div className="container-x">
        <SectionHeading eyebrow="Currently exploring" title={<>AI &amp; <span className="gradient-text">emerging technologies</span></>} lead="Alongside full stack and backend development, I'm learning AI/ML and Generative AI, and exploring how AI-powered applications are built." />

        <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-violet/20 blur-3xl" />
          <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-2">
            <Reveal>
              <p className="chip mb-4"><Sparkles size={13} className="text-violet" /> Learning journey</p>
              <h3 className="font-display text-2xl font-semibold">{aiTraining.title}</h3>
              <p className="mt-3" style={{ color: '#b8c2dc' }}>
                Hands-on training covering the building blocks of modern AI applications. I&apos;m applying what I learn to AI-powered projects like Nextora and IntelliPath, and I&apos;m still early in this journey.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Training topics">
                {aiTraining.topics.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <NeuralNet />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
