import { ArrowUp } from 'lucide-react'
import { nav, profile } from '../content'
import { LinkedInIcon } from '../components/Icons'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900 text-white">
      <div className="wrap flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl">{profile.name}</p>
          <p className="mt-1 text-[15px] text-white/55">{profile.title} · {profile.currentOrg}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-white/60">
            {nav.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="hover:text-white">{n.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-[13px] text-white/45">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-signal hover:text-signal">
            <LinkedInIcon />
          </a>
          <a href="#home" aria-label="Back to top" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-signal hover:text-signal">
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
