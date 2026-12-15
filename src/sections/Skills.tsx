import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { skillGroups } from '../content'
import { Reveal, SectionHead } from '../components/Reveal'

const C = 300 // svg centre
const HUB_R = 150

/**
 * A map of how her skills group together — grouping only, no proficiency scores.
 * The selected group swings round to the right and fans its skills out as a labelled column.
 */
function Constellation({ active, setActive }: { active: number; setActive: (i: number) => void }) {
  const n = skillGroups.length
  const spring = { type: 'spring' as const, stiffness: 90, damping: 18 }
  return (
    <svg viewBox="0 0 820 600" className="h-full w-full" role="img" aria-label="Map of skill groups and the skills in each group">
      <defs>
        <radialGradient id="core">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#A78BFA" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={HUB_R} fill="none" stroke="rgba(11,20,38,0.10)" strokeDasharray="2 6" />
      <circle cx={C} cy={C} r={HUB_R + 70} fill="none" stroke="rgba(11,20,38,0.05)" />

      {skillGroups.map((g, gi) => {
        const a = ((gi - active) / n) * Math.PI * 2
        const hx = C + Math.cos(a) * HUB_R
        const hy = C + Math.sin(a) * HUB_R
        const on = gi === active
        const m = g.skills.length
        return (
          <g key={g.name}>
            <motion.line x1={C} y1={C} initial={false} animate={{ x2: hx, y2: hy, strokeOpacity: on ? 0.9 : 0.3, strokeWidth: on ? 2.5 : 1.5 }} transition={spring} stroke={g.color} />
            {g.skills.map((sk, si) => {
              // active: a tidy column to the right; inactive: a small ring round the hub
              const col = { x: hx + 110, y: hy + (si - (m - 1) / 2) * 34 }
              const b = (si / m) * Math.PI * 2
              const ring = { x: hx + Math.cos(b) * 34, y: hy + Math.sin(b) * 34 }
              const pt = on ? col : ring
              return (
                <g key={sk}>
                  <motion.line initial={false} animate={{ x1: hx, y1: hy, x2: pt.x, y2: pt.y, strokeOpacity: on ? 0.5 : 0.2 }} transition={spring} stroke={g.color} />
                  <motion.circle initial={false} animate={{ cx: pt.x, cy: pt.y, r: on ? 5.5 : 3 }} transition={spring} fill={g.color} fillOpacity={on ? 1 : 0.6} />
                  {on && (
                    <motion.text
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + si * 0.05 }}
                      x={pt.x + 12}
                      y={pt.y + 5}
                      className="fill-ink text-[17px] font-medium"
                    >
                      {sk}
                    </motion.text>
                  )}
                </g>
              )
            })}
            <g className="cursor-pointer" onClick={() => setActive(gi)}>
              <title>{g.name}</title>
              <motion.circle initial={false} animate={{ cx: hx, cy: hy, r: on ? 24 : 15 }} transition={spring} fill={g.color} stroke="#fff" strokeWidth={3} />
              {on && <motion.circle initial={false} animate={{ cx: hx, cy: hy }} transition={spring} r={34} fill="none" stroke={g.color} strokeOpacity={0.35} strokeWidth={8} />}
            </g>
          </g>
        )
      })}
      <circle cx={C} cy={C} r={36} fill="url(#core)" />
      <text x={C} y={C + 7} textAnchor="middle" className="fill-ink font-display text-[22px]">RK</text>
    </svg>
  )
}

export function Skills() {
  const [active, setActive] = useState(0)
  const g = skillGroups[active]

  return (
    <section id="skills" className="section relative overflow-hidden bg-paper">
      <motion.div
        className="pointer-events-none absolute right-[-10%] top-[10%] h-[620px] w-[620px] rounded-full blur-3xl"
        animate={{ background: `radial-gradient(circle, ${g.color}33, transparent 65%)` }}
        transition={{ duration: 0.8 }}
        aria-hidden="true"
      />
      <div className="wrap relative">
        <SectionHead
          kicker="Skills and expertise"
          title="What I bring to the table."
          intro="Six groups of skills, each with where it comes from. Pick a group to see its skills. This map shows how my skills group together, not scores."
        />

        <Reveal className="mt-14 grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
          <div className="flex flex-col gap-4">
            <div role="tablist" aria-label="Skill categories" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {skillGroups.map((s, i) => {
                const on = i === active
                return (
                  <button
                    key={s.name}
                    role="tab"
                    id={`skill-tab-${i}`}
                    aria-selected={on}
                    aria-controls="skill-panel"
                    onClick={() => setActive(i)}
                    className={`relative flex min-h-[56px] items-center gap-3 rounded-xl px-4 py-3 text-left text-[14.5px] transition-colors lg:px-5 lg:py-4 lg:text-[16.5px] ${on ? 'text-white' : 'text-ink/75 hover:bg-ink/[0.04] hover:text-ink'}`}
                  >
                    {on && <motion.span layoutId="skill-bg" className="absolute inset-0 rounded-xl bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                    <span className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color, boxShadow: on ? `0 0 12px ${s.color}` : undefined }} />
                    <span className="relative z-10 flex-1 font-medium">{s.name}</span>
                    <span className="relative z-10 hidden text-sm tabular-nums lg:block" style={{ color: on ? s.color : '#5B6578' }}>{s.skills.length}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active}`}
            className="relative overflow-hidden rounded-3xl border bg-white/80 p-6 backdrop-blur transition-colors duration-500 sm:p-8"
            style={{ borderColor: `${g.color}66` }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={g.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-4xl">{g.name}</h3>
                  <p className="text-[13px] text-slate2">
                    <span className="font-medium text-ink">Where from:</span> {g.seenAt}
                  </p>
                </div>
                <p className="mt-1 text-[16px] text-slate2">{g.blurb}</p>
              </motion.div>
            </AnimatePresence>

            {/* desktop: the map; mobile: chips */}
            <div className="mx-auto mt-4 hidden aspect-[820/600] w-full md:block">
              <Constellation active={active} setActive={setActive} />
            </div>
            <ul className="mt-6 flex flex-wrap gap-2 md:hidden">
              {g.skills.map((s) => (
                <li key={s} className="rounded-full px-3.5 py-1.5 text-[14px] text-ink" style={{ background: `${g.color}26` }}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
