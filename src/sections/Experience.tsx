import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ChevronDown, Users } from 'lucide-react'
import { useRef, useState } from 'react'
import { experience, leadership, type Role } from '../content'
import { Reveal, SectionHead } from '../components/Reveal'

function RoleCard({ role, defaultOpen }: { role: Role; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const hasPoints = role.points.length > 0
  const id = `role-${role.org.replace(/\W+/g, '-').toLowerCase()}`

  return (
    <article className="group relative pl-10 sm:pl-16">
      {/* node */}
      <span className="absolute left-0 top-8 grid h-[22px] w-[22px] -translate-x-1/2 place-items-center rounded-full border border-ink/15 bg-paper sm:left-0">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: role.color }} />
        {role.current && <span className="absolute inset-0 animate-ping rounded-full border" style={{ borderColor: role.color }} />}
      </span>

      <div className="card relative overflow-hidden p-6 transition-all duration-500 hover:-translate-y-0.5 sm:p-8" style={{ boxShadow: `0 30px 60px -40px ${role.color}` }}>
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: role.color }} />
        <div className="relative">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div>
            <p className="text-sm text-slate2">
              {role.period} · {role.location}
            </p>
            <h3 className="mt-2 font-display text-[2rem] leading-tight">
              {role.org}
              {role.orgNote && <span className="text-slate2"> · {role.orgNote}</span>}
            </h3>
            <p className="mt-1 text-[16px] font-medium text-ink/85">{role.title}</p>
          </div>
          {role.current && (
            <span className="chip shrink-0 self-start border-transparent font-medium text-ink" style={{ background: `${role.color}33` }}>Current role</span>
          )}
        </div>

        <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-ink/75">{role.summary}</p>

        {role.pending && !hasPoints && (
          <p className="mt-3 text-[14px] italic text-slate2">More detail on this role coming soon.</p>
        )}

        {hasPoints && (
          <>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={id}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="mt-5 space-y-3 border-t border-ink/10 pt-5">
                    {role.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[15.5px] leading-relaxed text-ink/80">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: role.color }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={id}
              className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-medium text-ink hover:text-signal-deep"
            >
              {open ? 'Show less' : `Show what I did (${role.points.length})`}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
          </>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {role.tags.map((t) => (
            <span key={t} className="chip border-transparent text-ink/80" style={{ background: `${role.color}22` }}>{t}</span>
          ))}
        </div>
        </div>
      </div>
    </article>
  )
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="section relative overflow-hidden bg-paper-2">
      <div className="pointer-events-none absolute -left-40 top-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(52,211,153,0.16),transparent_65%)] blur-2xl" aria-hidden="true" />
      <div className="wrap relative">
        <SectionHead
          kicker="Experience"
          title="From research to product."
          intro="Three industry roles in about two and a half years, each one closer to the product and the people who use it."
        />

        <div ref={ref} className="relative mt-16 ml-2.5 space-y-8 sm:ml-0">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-ink/10" aria-hidden="true">
            <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-coral via-mint to-violet" />
          </div>
          {experience.map((r, i) => (
            <Reveal key={r.org} delay={0.05 * i}>
              <RoleCard role={r} defaultOpen={i === 1} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-violet" />
            <h3 className="text-[17px] font-semibold">Leadership and volunteering</h3>
          </div>
          <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((l) => (
              <div key={l.title + l.period} className="bg-paper p-5 transition-colors hover:bg-white">
                <p className="text-[13px] text-slate2">{l.period}</p>
                <p className="mt-2 text-[15px] font-semibold leading-snug">{l.title}</p>
                <p className="mt-1 text-[14px] text-ink/65">{l.org}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
