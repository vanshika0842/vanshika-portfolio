import { motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons'
import { Magnetic } from '../components/ui/Magnetic'
import { Reveal } from '../components/ui/Reveal'
import { profile } from '../data/portfolio'

export function Contact() {
  const reduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n${form.name}\n${form.email}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[0.95rem] text-white placeholder:text-white/30 transition focus:border-cyan/60 focus:bg-white/[0.06] focus:outline-none'

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {[
          { c: 'rgba(34,211,238,0.16)', l: '8%', t: '10%', s: 420 },
          { c: 'rgba(139,92,246,0.18)', l: '70%', t: '40%', s: 520 },
          { c: 'rgba(59,130,246,0.14)', l: '35%', t: '75%', s: 380 },
        ].map((o, i) => (
          <motion.div key={i} className="absolute rounded-full blur-3xl" style={{ background: o.c, left: o.l, top: o.t, width: o.s, height: o.s }} animate={reduce ? undefined : { x: [0, 40, -20, 0], y: [0, -30, 20, 0] }} transition={{ duration: 16 + i * 3, repeat: Infinity, ease: 'easeInOut' }} />
        ))}
      </div>

      <div className="container-x relative">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow mb-4">Get in touch</p>
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
            Have an idea? <span className="gradient-text">Let&apos;s build something meaningful.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl" style={{ color: 'var(--muted)' }}>
            I&apos;m always happy to talk about software development roles, projects and ideas.
          </p>
        </Reveal>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass h-full rounded-3xl p-6 sm:p-8">
              <h3 className="mb-5 font-display text-xl font-semibold">Contact channels</h3>
              <ul className="space-y-3">
                <li className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-3">
                    <Mail size={20} className="shrink-0 text-cyan" />
                    <span className="min-w-0"><span className="block font-mono text-[0.65rem] tracking-widest text-white/40">EMAIL</span><span className="block break-all text-[0.86rem] sm:text-[0.95rem]">{profile.email}</span></span>
                  </a>
                  <button type="button" onClick={copy} aria-label="Copy email address" className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.04] transition hover:border-cyan/50">
                    {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
                  </button>
                </li>
                <li>
                  <a href={profile.phoneHref} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan/40">
                    <Phone size={20} className="text-cyan" />
                    <span><span className="block font-mono text-[0.65rem] tracking-widest text-white/40">PHONE</span><span className="block text-[0.95rem]">{profile.phone}</span></span>
                  </a>
                </li>
              </ul>
              <div className={`mt-4 grid gap-3 ${profile.github ? "grid-cols-2" : "grid-cols-1"}`}>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center"><LinkedinIcon /> LinkedIn</a>
                {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost justify-center"><GithubIcon /> GitHub</a>}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="glass rounded-3xl p-6 sm:p-8" aria-label="Contact form">
              <h3 className="mb-5 font-display text-xl font-semibold">Send a message</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-white/65">Your name
                  <input required name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={`${field} mt-1.5`} placeholder="Your name" />
                </label>
                <label className="block text-sm text-white/65">Your email
                  <input required type="email" name="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`${field} mt-1.5`} placeholder="you@example.com" />
                </label>
              </div>
              <label className="mt-4 block text-sm text-white/65">Message
                <textarea required name="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} mt-1.5 resize-y`} placeholder="Tell me about the role, project or idea" />
              </label>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Magnetic><button type="submit" className="btn btn-primary"><Send size={17} /> Send message</button></Magnetic>
                <p className="text-xs text-white/40" role="status">{sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app with the message prefilled.'}</p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
