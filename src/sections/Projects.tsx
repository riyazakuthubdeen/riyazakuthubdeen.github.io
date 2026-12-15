import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../content'
import { Reveal, SectionHead } from '../components/Reveal'
import { Tilt } from '../components/Interactive'
import { Aurora } from '../components/Aurora'
import { lockScroll } from '../components/smooth'

/** Small drawings that say what each project was about. */
function Motif({ id }: { id: string }) {
  const c = 'stroke-current'
  if (id === 'multilingual')
    return (
      <div className="flex items-end gap-4 font-display" aria-hidden="true">
        <span className="text-5xl text-signal">A</span>
        <span className="text-5xl text-violet">අ</span>
        <span className="text-5xl text-coral">அ</span>
      </div>
    )
  if (id === 'pickup-points')
    return (
      <svg viewBox="0 0 200 70" className="h-16 w-48" aria-hidden="true">
        <path d="M5 55 C 50 55, 60 20, 100 30 S 160 60, 195 25" className={`${c} fill-none`} strokeWidth="1.5" strokeDasharray="4 5" />
        {[[30, 53], [100, 30], [170, 44]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="9" className="fill-current stroke-current" fillOpacity={0.15} strokeWidth="1.5" />
            <circle r="3" className="fill-current" />
          </g>
        ))}
      </svg>
    )
  if (id === 'feature-validation')
    return (
      <svg viewBox="0 0 200 70" className="h-16 w-48" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${8 + i * 22})`}>
            <rect x="2" y="0" width="14" height="14" rx="4" className="fill-none stroke-current" strokeWidth="1.5" />
            <path d="M5.5 7.5 L8.5 10.5 L13 4.5" className="fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="26" y="5" width={[140, 110, 155][i]} height="4" rx="2" className="fill-white/20" />
          </g>
        ))}
      </svg>
    )
  // research: a sunburst, echoing the findings chart she presented
  return (
    <svg viewBox="-40 -40 80 80" className="h-20 w-20" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, i) => {
        const a0 = (i / 12) * Math.PI * 2
        const a1 = ((i + 1) / 12) * Math.PI * 2 - 0.06
        const r = [34, 26, 30, 22, 36, 28, 24, 33, 27, 31, 23, 29][i]
        return (
          <path
            key={i}
            d={`M0 0 L${Math.cos(a0) * r} ${Math.sin(a0) * r} A${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} Z`}
            fill={['#22D3EE', '#A78BFA', '#FB7185', '#FBBF24', '#34D399', '#60A5FA'][i % 6]}
            fillOpacity={0.55 + (i % 3) * 0.15}
          />
        )
      })}
      <circle r="5" className="fill-ink" />
    </svg>
  )
}

function CaseStudy({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    lockScroll(true)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  const rows: [string, string | undefined][] = [
    ['Business problem', p.problem],
    ['Objective', p.objective],
    ['Key findings', p.findings],
    ['Outcome', p.outcome],
  ]

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-paper text-ink shadow-2xl sm:rounded-3xl"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-paper/90 px-6 py-4 backdrop-blur sm:px-10">
          <p className="text-sm text-slate2">Case study</p>
          <button ref={closeRef} onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5" aria-label="Close case study">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-6 pb-10 pt-6 sm:px-10">
          <p className="text-sm font-medium" style={{ color: p.color === '#FBBF24' ? '#B7791F' : p.color === '#34D399' ? '#059669' : p.color === '#22D3EE' ? '#0E7490' : p.color }}>{p.context}</p>
          <h3 id="case-title" className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{p.title}</h3>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75">{p.summary}</p>

          <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {rows.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="grid gap-2 py-5 sm:grid-cols-[180px_1fr] sm:gap-8">
                <dt className="text-sm font-semibold">{k}</dt>
                <dd className="text-[16px] leading-relaxed text-ink/80">{v}</dd>
              </div>
            ))}
            <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr] sm:gap-8">
              <dt className="text-sm font-semibold">Approach</dt>
              <dd>
                <ul className="space-y-2">
                  {p.approach.map((a) => (
                    <li key={a} className="flex gap-3 text-[16px] leading-relaxed text-ink/80">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
                      {a}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="grid gap-2 py-5 sm:grid-cols-[180px_1fr] sm:gap-8">
              <dt className="text-sm font-semibold">Tools and methods</dt>
              <dd className="flex flex-wrap gap-2">
                {p.tools.map((t) => (
                  <span key={t} className="chip border-ink/15 bg-white">{t}</span>
                ))}
              </dd>
            </div>
          </dl>

          {p.pending && (
            <p className="mt-6 rounded-xl bg-ink/[0.04] px-4 py-3 text-[14px] text-slate2">
              A fuller write-up of this project, with findings and outcomes, is coming soon.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])

  return (
    <section id="projects" className="section on-dark relative isolate overflow-hidden bg-ink text-white">
      <Aurora intensity={0.55} />
      <div className="wrap">
        <SectionHead
          dark
          kicker="Projects and case studies"
          title="Work that started with a real problem."
          intro="Selected work from my product and research experience. Open a card to see the approach."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={0.06 * (i % 2)} className="h-full">
              <Tilt max={5} className="h-full rounded-3xl">
              <button
                onClick={() => setOpen(p)}
                className="group relative flex h-full min-h-[320px] w-full flex-col justify-between overflow-hidden rounded-3xl border bg-white/[0.03] p-7 text-left transition-all duration-500 hover:bg-white/[0.06] sm:p-9"
                style={{ borderColor: `${p.color}40` }}
                aria-haspopup="dialog"
              >
                <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover:opacity-60" style={{ background: p.color }} />
                <div className="pointer-events-none absolute -bottom-24 -left-10 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-30" style={{ background: p.color }} />
                <div className="flex items-start justify-between gap-6">
                  <span style={{ color: p.color }}><Motif id={p.id} /></span>
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:text-ink">
                    <span className="absolute h-11 w-11 scale-0 rounded-full transition-transform duration-500 group-hover:scale-100" style={{ background: p.color }} />
                    <ArrowUpRight className="relative h-5 w-5" />
                  </span>
                </div>
                <div className="mt-10">
                  <p className="text-[13px] text-white/50">{p.context}</p>
                  <h3 className="mt-2 font-display text-[2rem] leading-[1.1]">{p.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-white/65">{p.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tools.map((t) => (
                      <span key={t} className="chip border-white/15 text-white/70">{t}</span>
                    ))}
                  </div>
                </div>
              </button>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>{open && <CaseStudy p={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
