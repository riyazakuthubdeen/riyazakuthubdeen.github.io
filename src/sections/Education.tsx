import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../content'
import { Reveal, SectionHead } from '../components/Reveal'
import { Aurora } from '../components/Aurora'

export function Education() {
  const [main, ...rest] = education
  return (
    <section id="education" className="section bg-paper">
      <div className="wrap">
        <SectionHead kicker="Education and certifications" title="Grounded in analytics." />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="h-full">
            <article className="relative isolate h-full overflow-hidden rounded-3xl bg-ink p-8 text-white sm:p-10">
              <Aurora intensity={0.9} />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-signal to-violet text-ink">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <p className="mt-8 text-sm text-white/55">{main.period}</p>
                <h3 className="mt-2 font-display text-[2.6rem] leading-[1.05] sm:text-5xl">{main.award}</h3>
                <p className="mt-3 text-[18px] text-signal">{main.detail}</p>
                <p className="mt-6 text-[17px] text-white/75">{main.school}</p>
                <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/55">
                  A foundation in data analysis, statistics, business analysis and business intelligence.
                </p>
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-5">
            {rest.map((e) => (
              <Reveal key={e.award}>
                <article className="card p-7">
                  <GraduationCap className="h-5 w-5 text-sky" />
                  <p className="mt-4 text-sm text-slate2">{e.period}</p>
                  <h3 className="mt-1 text-[19px] font-semibold">{e.award}</h3>
                  <p className="mt-1 text-[15px] text-ink/70">{e.school}</p>
                </article>
              </Reveal>
            ))}
            <Reveal className="flex-1">
              <article className="card h-full p-7">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-coral" />
                  <h3 className="text-[17px] font-semibold">Certifications</h3>
                </div>
                <ul className="mt-4 divide-y divide-ink/10">
                  {certifications.map((c) => (
                    <li key={c.name} className="py-4 first:pt-2 last:pb-0">
                      <p className="text-[15.5px] font-medium leading-snug">{c.name}</p>
                      <p className="mt-1 text-[14px] text-slate2">
                        {c.level} · {c.org} · {c.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
