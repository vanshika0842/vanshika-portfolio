import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navItems, profile } from '../data/portfolio'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = navItems.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className={`mx-auto flex max-w-[1180px] items-center justify-between rounded-2xl px-3 py-2.5 transition-all duration-300 sm:px-4 ${scrolled || open ? 'glass' : 'border border-transparent'}`}>
        <a href="#top" className="flex items-center gap-3" aria-label="Vanshika Sharma, back to top">
          <span className="flex h-10 min-w-[2.9rem] shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-cyan/30 bg-panel px-2 font-mono text-sm text-cyan">
            <span className="text-white/70">&lt;</span>VS<span className="text-violet">/&gt;</span>
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[0.95rem] font-semibold tracking-wide">{profile.name}</span>
            <span className="block font-mono text-[0.62rem] tracking-[0.18em] text-cyan">FULL STACK DEVELOPER</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden rounded-full border border-white/10 bg-white/[0.03] p-1 lg:block">
          <ul className="flex items-center">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} className={`block rounded-full px-4 py-2 text-sm transition-colors ${active === n.id ? 'bg-gradient-to-r from-cyan to-electric font-semibold text-[#03121a]' : 'text-white/70 hover:text-white'}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.resumeFile} download className="btn btn-primary !px-4 !py-2.5 text-sm">
            <Download size={16} aria-hidden /> <span className="hidden sm:inline">Resume</span>
            <span className="sr-only sm:hidden">Download resume</span>
          </a>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="glass mx-auto mt-2 max-w-[1180px] rounded-2xl p-3 lg:hidden">
            <ul className="grid gap-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`block rounded-xl px-4 py-3 ${active === n.id ? 'bg-cyan/10 text-cyan' : 'text-white/80'}`}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
