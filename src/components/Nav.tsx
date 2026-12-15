import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X, ArrowUpRight, Command } from 'lucide-react'
import { useEffect, useState } from 'react'
import { nav, profile } from '../content'
import { useActiveSection } from './useActiveSection'
import { LinkedInIcon } from './Icons'
import { openPalette } from './CommandPalette'
import { lockScroll, scrollToId } from './smooth'

const ids = [...nav.map((n) => n.id), 'approach', 'highlights']

export function Nav() {
  const raw = useActiveSection(ids)
  const active = raw === 'approach' ? 'about' : raw === 'highlights' ? 'education' : raw
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    lockScroll(open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled ? 'border-b border-white/10 bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="wrap flex h-[68px] items-center justify-between gap-6" aria-label="Main">
          <a href="#home" className="group flex items-center gap-3 text-white" aria-label={`${profile.name}, back to top`}>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 font-display text-lg transition-colors group-hover:border-signal group-hover:text-signal">
              RK
            </span>
            <span className="hidden text-[15px] font-medium tracking-tight sm:block">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[14px] transition-colors ${
                    active === item.id ? 'text-white' : 'text-white/55 hover:text-white'
                  }`}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden h-10 items-center gap-1.5 rounded-full border border-white/15 px-3 text-[13px] text-white/60 transition hover:border-white/40 hover:text-white md:inline-flex"
              aria-label="Open quick navigation (Ctrl or Cmd + K)"
              title="Quick navigation"
            >
              <Command className="h-3.5 w-3.5" /> K
            </button>
            {profile.cvUrl ? (
              <a href={profile.cvUrl} download className="btn-primary hidden !min-h-[40px] !px-5 text-sm sm:inline-flex">
                <Download className="h-4 w-4" /> Download CV
              </a>
            ) : (
              <a href="#contact" className="btn-primary hidden !min-h-[40px] !px-5 text-sm sm:inline-flex">
                Let’s connect <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[68px] z-40 bg-ink lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="wrap flex flex-col pt-6">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-white/10"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      setTimeout(() => scrollToId(item.id), 60)
                    }}
                    className={`flex items-center justify-between py-4 font-display text-3xl ${active === item.id ? 'text-signal' : 'text-white'}`}
                  >
                    {item.label}
                    <ArrowUpRight className="h-5 w-5 opacity-40" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="wrap mt-8 flex flex-wrap gap-3">
              {profile.cvUrl && (
                <a href={profile.cvUrl} download className="btn-primary">
                  <Download className="h-4 w-4" /> Download CV
                </a>
              )}
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
