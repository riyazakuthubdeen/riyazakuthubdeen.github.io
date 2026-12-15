import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { SplitWords } from './Interactive'

/** Fades and lifts children into view once. Respects reduced motion via MotionConfig. */
export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ kicker, title, intro, dark = false }: { kicker: string; title: ReactNode; intro?: ReactNode; dark?: boolean }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="kicker">{kicker}</p>
      {typeof title === 'string' ? (
        <SplitWords as="h2" text={title} className={`h2 mt-4 ${dark ? 'text-white' : 'text-ink'}`} />
      ) : (
        <h2 className={`h2 mt-4 ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      )}
      {intro && <p className={`mt-5 max-w-2xl text-[17px] leading-relaxed ${dark ? 'text-white/65' : 'text-slate2'}`}>{intro}</p>}
    </Reveal>
  )
}
