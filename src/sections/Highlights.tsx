import { motion } from 'framer-motion'
import { highlights } from '../content'
import { SectionHead } from '../components/Reveal'

export function Highlights() {
  return (
    <section id="highlights" className="section bg-paper-2" aria-label="Professional highlights">
      <div className="wrap">
        <SectionHead kicker="Highlights" title="At a glance." />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h, i) => (
            <motion.li
              key={h.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.6, delay: 0.07 * i }}
              className="group relative overflow-hidden bg-paper p-8 transition-colors duration-500 hover:bg-ink"
            >
              <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-70" style={{ background: h.color }} />
              <span className="relative block h-2.5 w-2.5 rounded-full transition-all duration-500 group-hover:w-14" style={{ background: h.color, boxShadow: `0 0 16px ${h.color}` }} />
              <h3 className="relative mt-6 font-display text-[1.9rem] leading-tight transition-colors duration-500 group-hover:text-white">{h.title}</h3>
              <p className="relative mt-3 text-[15.5px] leading-relaxed text-slate2 transition-colors duration-500 group-hover:text-white/65">{h.text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
