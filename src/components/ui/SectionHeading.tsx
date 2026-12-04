import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  lead?: string
  align?: 'center' | 'left'
}

export function SectionHeading({ eyebrow, title, lead, align = 'center' }: Props) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl`}>
      <p className="eyebrow mb-4 flex items-center gap-3 justify-center" style={{ justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">{title}</h2>
      {lead && <p className="mt-5 text-[1.02rem] leading-relaxed" style={{ color: 'var(--muted)' }}>{lead}</p>}
    </Reveal>
  )
}
