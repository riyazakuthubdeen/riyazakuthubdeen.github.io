import { motion } from 'framer-motion'
import { Brain, Footprints, MessageSquareText, Users } from 'lucide-react'
import { about, journey, palette } from '../content'
import { Reveal } from '../components/Reveal'
import { SplitWords } from '../components/Interactive'

const strengthStyle = [
  { icon: Brain, color: palette.violet },
  { icon: Footprints, color: palette.mint },
  { icon: MessageSquareText, color: palette.amber },
  { icon: Users, color: palette.coral },
]

function Journey() {
  return (
    <div className="relative mt-20">
      <Reveal>
        <p className="kicker">My path so far</p>
      </Reveal>

      {/* desktop: horizontal track */}
      <div className="relative mt-10 hidden lg:block">
        <div className="absolute left-0 right-0 top-[22px] h-[3px] rounded-full bg-ink/10" aria-hidden="true" />
        <motion.div
          className="absolute left-0 top-[22px] h-[3px] rounded-full"
          style={{ background: `linear-gradient(90deg, ${journey.map((j) => j.color).join(',')})` }}
          initial={{ width: '0%' }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
        <ol className="relative grid grid-cols-5 gap-6">
          {journey.map((j, i) => (
            <motion.li
              key={j.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.3 + i * 0.35, duration: 0.6 }}
              className="group"
            >
              <span
                className="relative grid h-11 w-11 place-items-center rounded-full border-[3px] bg-paper font-display text-[15px] transition-transform duration-300 group-hover:scale-110"
                style={{ borderColor: j.color, color: '#0B1426', boxShadow: `0 0 0 6px ${j.color}22` }}
              >
                {j.year.slice(2)}
              </span>
              <p className="mt-5 font-display text-3xl" style={{ color: j.color === palette.amber ? '#B7791F' : undefined }}>{j.year}</p>
              <p className="mt-2 text-[15px] font-semibold leading-snug text-ink">{j.title}</p>
              <p className="mt-1 text-[14px] text-slate2">{j.org}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* mobile: vertical */}
      <ol className="relative mt-8 space-y-6 border-l-[3px] border-ink/10 pl-7 lg:hidden">
        {journey.map((j) => (
          <Reveal key={j.year} y={12}>
            <li className="relative">
              <span className="absolute -left-[40px] top-1 h-5 w-5 rounded-full border-[3px] bg-paper" style={{ borderColor: j.color }} />
              <p className="font-display text-2xl">{j.year}</p>
              <p className="text-[15px] font-semibold">{j.title}</p>
              <p className="text-[14px] text-slate2">{j.org}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="section relative overflow-hidden bg-paper">
      <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_65%)] blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_65%)] blur-2xl" aria-hidden="true" />
      <div className="wrap relative">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="kicker">About</p>
            <SplitWords as="h2" text={about.lead} className="h2 mt-4" />
            <div className="mt-8 hidden flex-wrap gap-2 lg:flex">
              {about.interests.map((t, i) => (
                <span key={t} className="chip border-transparent font-medium text-ink" style={{ background: `${Object.values(palette)[i]}26` }}>
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-3 hidden text-[13px] text-slate2 lg:block">Career interests</p>
          </Reveal>

          <div>
            <div className="space-y-5 text-[18px] leading-[1.7] text-ink/80">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className={i === 0 ? 'text-[21px] leading-[1.6] text-ink' : ''}>{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {about.strengths.map((s, i) => {
                const { icon: Icon, color } = strengthStyle[i]
                return (
                  <Reveal key={s.title} delay={i * 0.06} y={14}>
                    <div
                      className="group relative h-full overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-500 hover:-translate-y-1"
                      style={{ borderColor: `${color}55` }}
                    >
                      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-80" style={{ background: color }} />
                      <span className="relative grid h-11 w-11 place-items-center rounded-xl text-ink" style={{ background: `${color}33` }}>
                        <Icon className="h-5 w-5" style={{ color: color === palette.amber ? '#B7791F' : color }} />
                      </span>
                      <h3 className="relative mt-4 text-[17px] font-semibold">{s.title}</h3>
                      <p className="relative mt-1.5 text-[15px] leading-relaxed text-slate2">{s.text}</p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal className="mt-10 lg:hidden">
              <p className="text-sm font-medium text-ink">Career interests</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.interests.map((t, i) => (
                  <span key={t} className="chip border-transparent text-ink" style={{ background: `${Object.values(palette)[i]}26` }}>{t}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Journey />
      </div>
    </section>
  )
}
