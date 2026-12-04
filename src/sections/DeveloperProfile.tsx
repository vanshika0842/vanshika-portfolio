import { ExternalLink, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GithubIcon, LinkedinIcon } from '../components/ui/Icons'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { githubUsername, interests, profile } from '../data/portfolio'

interface GhUser { public_repos: number; followers: number; html_url: string }
interface GhRepo { id: number; name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; fork: boolean }

/** Real GitHub data only. Renders nothing about GitHub unless a profile URL is configured and the API responds. */
function useGithub() {
  const [user, setUser] = useState<GhUser | null>(null)
  const [repos, setRepos] = useState<GhRepo[]>([])
  useEffect(() => {
    if (!githubUsername) return
    const ctrl = new AbortController()
    const base = `https://api.github.com/users/${githubUsername}`
    Promise.all([
      fetch(base, { signal: ctrl.signal }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
      fetch(`${base}/repos?sort=updated&per_page=30`, { signal: ctrl.signal }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
    ])
      .then(([u, r]: [GhUser, GhRepo[]]) => {
        setUser(u)
        setRepos(r.filter((x) => !x.fork).slice(0, 6))
      })
      .catch(() => {
        /* offline / rate limited: stay quiet, show no numbers rather than invent any */
      })
    return () => ctrl.abort()
  }, [])
  return { user, repos }
}

export function DeveloperProfile() {
  const { user, repos } = useGithub()
  return (
    <section id="profile" className="section-pad">
      <div className="container-x">
        <SectionHeading eyebrow="Developer profile" title={<>Find me <span className="gradient-text">online</span></>} lead="Profiles, interests and the work I'm focused on." />

        <div className="grid gap-5 md:grid-cols-2">
          {profile.github && (
            <Reveal>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass glow-border group flex h-full flex-col rounded-2xl p-6 transition hover:-translate-y-1">
                <span className="flex items-center justify-between">
                  <span className="flex items-center gap-3 font-display text-lg font-semibold"><GithubIcon className="text-2xl" /> GitHub</span>
                  <ExternalLink size={16} className="text-white/40 group-hover:text-cyan" />
                </span>
                <span className="mt-2 font-mono text-sm text-cyan">@{githubUsername}</span>
                {user && (
                  <span className="mt-4 flex gap-6 font-mono text-sm text-white/65">
                    <span><b className="text-white">{user.public_repos}</b> public repos</span>
                    <span><b className="text-white">{user.followers}</b> followers</span>
                  </span>
                )}
              </a>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="glass glow-border group flex h-full flex-col rounded-2xl p-6 transition hover:-translate-y-1">
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-3 font-display text-lg font-semibold"><LinkedinIcon className="text-2xl text-[#4aa3ff]" /> LinkedIn</span>
                <ExternalLink size={16} className="text-white/40 group-hover:text-cyan" />
              </span>
              <span className="mt-2 break-all font-mono text-sm text-cyan">linkedin.com/in/vanshika-sharma-tech</span>
              <span className="mt-4 text-sm text-white/55">Connect with me for opportunities and collaboration.</span>
            </a>
          </Reveal>
          <Reveal delay={0.1} className={profile.github ? 'md:col-span-2' : 'md:col-span-1'}>
            <div className="glass h-full rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold">Technical interests</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {interests.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {repos.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-white/40">Recent repositories</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((r) => (
                <li key={r.id}>
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="glass glow-border block h-full rounded-2xl p-5 transition hover:-translate-y-1">
                    <span className="flex items-center justify-between font-display font-semibold">{r.name}{r.stargazers_count > 0 && <span className="flex items-center gap-1 font-mono text-xs text-white/50"><Star size={12} />{r.stargazers_count}</span>}</span>
                    {r.description && <span className="mt-2 line-clamp-2 block text-sm text-white/55">{r.description}</span>}
                    {r.language && <span className="chip mt-3">{r.language}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
