import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Briefcase, GraduationCap, MapPin } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../content'
import { LinkedInIcon } from '../components/Icons'
import { Magnetic, SplitWords } from '../components/Interactive'
import { Aurora } from '../components/Aurora'
import { InsightEngine } from '../components/InsightEngine'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const visY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15])

  return (
    <section id="home" ref={ref} className="on-dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-20 pt-28 text-white sm:pt-32">
      <Aurora />

      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.div
            className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-sm text-white/70 backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9, ease }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-signal to-violet px-3 py-0.5 font-medium text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
              </span>
              {profile.title}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </span>
          </motion.div>

          <h1 className="mt-7 font-display text-[3.7rem] leading-[0.92] tracking-[-0.02em] sm:text-[5.6rem] xl:text-[6.6rem]">
            <SplitWords text="Riyaza" delay={1.0} className="block" />
            <SplitWords
              text="Kuthubdeen"
              delay={1.1}
              className="block"
              wordClassName="animate-shimmer bg-[linear-gradient(100deg,#22D3EE,#A78BFA,#FB7185,#FBBF24,#34D399,#22D3EE)] bg-[length:300%_100%] bg-clip-text pr-1 text-transparent"
            />
          </h1>

          <motion.p
            className="mt-6 max-w-xl font-display text-[1.8rem] italic leading-[1.15] text-white/90 sm:text-[2.2rem]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease }}
          >
            {profile.headline}
          </motion.p>

          <motion.p
            className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/65"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4, ease }}
          >
            {profile.intro}
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.5, ease }}>
            <Magnetic>
              <a href="#projects" className="btn group bg-gradient-to-r from-signal via-violet to-coral text-ink shadow-[0_10px_40px_-10px_rgba(167,139,250,0.8)] hover:brightness-110">
                Explore my work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-ghost">Let’s connect</a>
            </Magnetic>
            <Magnetic strength={0.5}>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-sky hover:bg-sky/10 hover:text-sky"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.dl className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.8 }}>
            <div className="flex items-center gap-3 rounded-2xl border border-coral/25 bg-coral/[0.07] px-4 py-3">
              <Briefcase className="h-4 w-4 shrink-0 text-coral" />
              <div>
                <dt className="text-[12px] text-white/50">Currently</dt>
                <dd className="text-[14px] font-medium">Product Associate · Daraz</dd>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-violet/25 bg-violet/[0.07] px-4 py-3">
              <GraduationCap className="h-4 w-4 shrink-0 text-violet" />
              <div>
                <dt className="text-[12px] text-white/50">Education</dt>
                <dd className="text-[14px] font-medium">BBSc (Hons) Business Analytics</dd>
              </div>
            </div>
          </motion.dl>
        </motion.div>

        {/* Animated data-to-decision visual */}
        <motion.figure
          style={{ y: visY }}
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.9, ease }}
        >
          <div className="absolute -inset-px -z-10 rounded-[30px] bg-[conic-gradient(from_180deg,#22D3EE,#A78BFA,#FB7185,#FBBF24,#34D399,#22D3EE)] opacity-60 blur-[2px]" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[30px] bg-ink-900/90 p-4 backdrop-blur-xl sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-coral/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-mint/80" />
              </div>
              <p className="text-[12px] text-white/45">From data to decision{reduce ? '' : ' · move your cursor through it'}</p>
            </div>
            <InsightEngine />
          </div>
          <figcaption className="sr-only">How I turn many noisy inputs into one clear product decision.</figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
