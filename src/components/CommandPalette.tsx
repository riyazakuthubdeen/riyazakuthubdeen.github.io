import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Copy, CornerDownLeft, Mail, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { nav, profile } from '../content'
import { LinkedInIcon } from './Icons'
import { lockScroll, scrollToId } from './smooth'

type Cmd = { id: string; label: string; hint: string; icon: JSX.Element; run: () => void }

export const openPalette = () => window.dispatchEvent(new Event('open-palette'))

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const [note, setNote] = useState('')
  const input = useRef<HTMLInputElement>(null)

  const cmds: Cmd[] = useMemo(
    () => [
      ...nav.map((n) => ({ id: n.id, label: `Go to ${n.label}`, hint: 'Section', icon: <ArrowRight className="h-4 w-4" />, run: () => scrollToId(n.id) })),
      { id: 'approach', label: 'Go to How I work', hint: 'Section', icon: <ArrowRight className="h-4 w-4" />, run: () => scrollToId('approach') },
      {
        id: 'copy',
        label: 'Copy email address',
        hint: profile.email,
        icon: <Copy className="h-4 w-4" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setNote('Email copied')
          } catch {
            setNote(profile.email)
          }
        },
      },
      { id: 'mail', label: 'Write an email', hint: 'Opens your email app', icon: <Mail className="h-4 w-4" />, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: 'li', label: 'Open LinkedIn profile', hint: 'New tab', icon: <LinkedInIcon />, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
    ],
    [],
  )
  const list = cmds.filter((c) => (c.label + ' ' + c.hint).toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [])

  useEffect(() => {
    lockScroll(open)
    if (open) {
      setQ('')
      setI(0)
      setNote('')
      setTimeout(() => input.current?.focus(), 30)
    }
  }, [open])

  const exec = (c?: Cmd) => {
    if (!c) return
    if (c.id === 'copy') return c.run()
    setOpen(false)
    setTimeout(c.run, 80) // after the scroll lock is released
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[150] flex items-start justify-center bg-ink/60 px-4 pt-[14vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-800 text-white shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]"
            initial={{ y: -12, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 text-white/40" />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value)
                  setI(0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    setI((v) => Math.min(v + 1, list.length - 1))
                  }
                  if (e.key === 'ArrowUp') {
                    e.preventDefault()
                    setI((v) => Math.max(v - 1, 0))
                  }
                  if (e.key === 'Enter') exec(list[i])
                }}
                placeholder="Jump to a section or take an action…"
                className="h-14 w-full bg-transparent text-[16px] outline-none placeholder:text-white/35"
                aria-controls="palette-list"
                aria-activedescendant={list[i] ? `cmd-${list[i].id}` : undefined}
              />
              <kbd className="rounded border border-white/15 px-1.5 py-0.5 text-[11px] text-white/45">Esc</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-white/45">No matches</li>}
              {list.map((c, k) => (
                <li
                  key={c.id + c.label}
                  id={`cmd-${c.id}`}
                  role="option"
                  aria-selected={k === i}
                  onMouseEnter={() => setI(k)}
                  onClick={() => exec(c)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-[15px] ${k === i ? 'bg-white/10 text-white' : 'text-white/70'}`}
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-lg ${k === i ? 'bg-signal text-ink' : 'bg-white/5'}`}>{c.icon}</span>
                  <span className="flex-1">{c.label}</span>
                  <span className="truncate text-[12px] text-white/40">{c.hint}</span>
                  {k === i && <CornerDownLeft className="h-3.5 w-3.5 text-white/40" />}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[12px] text-white/40">
              <span aria-live="polite" className="text-signal">{note}</span>
              <span>↑ ↓ to move · Enter to select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
