import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="container-x flex flex-col items-center justify-between gap-3 text-sm text-white/40 sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p className="font-mono text-xs">Built with React · TypeScript · Three.js · Framer Motion</p>
      </div>
    </footer>
  )
}
