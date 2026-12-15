import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { Search, GitBranch, CheckCircle2, Presentation } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { process } from '../content'
import { SplitWords } from '../components/Interactive'
import { lenis } from '../components/smooth'

const icons = [Search, GitBranch, CheckCircle2, Presentation]
const N = process.length

function useIsDesktop() {
  const q = '(min-width: 900px) and (min-height: 700px)'
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setD(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return d
}

/**
 * Desktop: a pinned, scroll-driven story — the four stages advance as you scroll.
 * Mobile: the same content as tappable tabs.
 */
export function Process() {
  const desktop = useIsDesktop()
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const stage = process[active]
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const line = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '100%'])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!desktop) return
    setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N * 0.999))))
  })

  const pick = (i: number) => {
    if (!desktop || !track.current) return setActive(i)
    const top = track.current.getBoundingClientRect().top + window.scrollY
    const span = track.current.offsetHeight - window.innerHeight
    const y = top + span * ((i + 0.5) / N)
    if (lenis) lenis.scrollTo(y, { duration: 1.1 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section id="approach" className="on-dark relative isolate overflow-clip bg-ink text-white" aria-labelledby="approach-title">
      <div ref={track} className={desktop ? 'relative h-[360vh]' : 'relative'}>
        <div className={desktop ? 'sticky top-0 flex h-screen items-center overflow-hidden' : 'py-24'}>
          <div className="grid-dots absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <motion.div
            className="absolute -z-10 h-[640px] w-[640px] rounded-full blur-3xl"
            animate={{ left: `${10 + active * 18}%`, top: active % 2 ? '35%' : '10%', background: `radial-gradient(circle, ${stage.color}40, transparent 65%)` }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="wrap grid w-full gap-12 min-[900px]:grid-cols-[0.95fr_1.05fr] min-[900px]:gap-16">
            {/* Left: title + stage rail */}
            <div className="flex flex-col justify-center">
              <p className="kicker">How I work</p>
              <SplitWords as="h2" text="Every decision starts with a question." className="h2 mt-4 text-white" />
              <p id="approach-title" className="mt-5 max-w-md text-[17px] leading-relaxed text-white/60">
                Four steps I follow. Each one lists the work I have actually done at that step.
                {desktop && <span className="text-white/40"> Scroll to move through them.</span>}
              </p>

              <div className="relative mt-10" role="tablist" aria-label="Stages of my approach" aria-orientation="vertical">
                <div className="absolute bottom-6 left-[27px] top-6 w-px bg-white/10" aria-hidden="true">
                  {desktop ? (
                    <motion.div style={{ height: line }} className="w-full bg-gradient-to-b from-signal via-violet via-60% to-amber" />
                  ) : (
                    <motion.div animate={{ height: `${(active / (N - 1)) * 100}%` }} className="w-full bg-gradient-to-b from-signal via-violet via-60% to-amber" />
                  )}
                </div>
                <div className="space-y-2">
                  {process.map((s, i) => {
                    const Icon = icons[i]
                    const on = i === active
                    const done = i < active
                    return (
                      <button
                        key={s.key}
                        role="tab"
                        id={`tab-${s.key}`}
                        aria-selected={on}
                        aria-controls="stage-panel"
                        tabIndex={on ? 0 : -1}
                        onClick={() => pick(i)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') pick(Math.min(N - 1, i + 1))
                          if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') pick(Math.max(0, i - 1))
                        }}
                        className="group relative flex w-full items-center gap-5 rounded-2xl py-2 pr-4 text-left"
                      >
                        <span
                          className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                            on ? 'scale-110 text-ink' : done ? 'bg-ink' : 'border-white/15 bg-ink text-white/50 group-hover:border-white/50 group-hover:text-white'
                          }`}
                          style={
                            on
                              ? { background: s.color, borderColor: s.color, boxShadow: `0 0 0 10px ${s.color}22, 0 0 40px ${s.color}66` }
                              : done
                                ? { borderColor: `${s.color}99`, color: s.color }
                                : undefined
                          }
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className={`block text-[18px] font-semibold transition-colors ${on ? 'text-white' : 'text-white/55 group-hover:text-white/80'}`}>{s.name}</span>
                          <span className={`block text-[14px] transition-colors ${on ? 'text-white/60' : 'text-white/35'}`}>{s.question}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right: detail panel */}
            <div id="stage-panel" role="tabpanel" aria-labelledby={`tab-${stage.key}`} aria-live="polite" className="relative flex items-center">
              <div className="relative w-full overflow-hidden rounded-[28px] border bg-gradient-to-br from-white/[0.07] to-white/[0.01] p-7 backdrop-blur transition-colors duration-700 sm:p-10" style={{ borderColor: `${stage.color}55`, boxShadow: `0 30px 80px -30px ${stage.color}55` }}>
                <span className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[13rem] leading-none opacity-[0.12]" style={{ color: stage.color }} aria-hidden="true">
                  {active + 1}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div key={stage.key} initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                    <p className="text-sm font-medium" style={{ color: stage.color }}>Step {active + 1} of {N}</p>
                    <h3 className="mt-2 font-display text-5xl sm:text-6xl">{stage.name}</h3>
                    <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/70">{stage.text}</p>
                    <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                      {stage.evidence.map((e, i) => (
                        <motion.li
                          key={e.what}
                          className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + 0.08 * i }}
                        >
                          <span className="text-[16px] text-white/90">{e.what}</span>
                          <span className="shrink-0 rounded-full px-2.5 py-0.5 text-[12px]" style={{ color: stage.color, background: `${stage.color}1a` }}>{e.where}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
