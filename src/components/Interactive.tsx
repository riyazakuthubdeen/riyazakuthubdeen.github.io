import { motion, useMotionTemplate, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/** Thin reading-progress bar under the nav. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-signal via-violet via-50% to-coral" aria-hidden="true" />
}

/** Ring cursor that follows the pointer and grows over interactive elements. Desktop only. */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    if (reduce || !finePointer()) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement
      setHover(!!t.closest('a,button,[role=tab],input,textarea,label'))
    }
    const d = () => setDown(true)
    const u = () => setDown(false)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', d)
    window.addEventListener('pointerup', u)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', d)
      window.removeEventListener('pointerup', u)
    }
  }, [reduce, x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference"
        aria-hidden="true"
      >
        <motion.div
          animate={{ width: hover ? 56 : 28, height: hover ? 56 : 28, opacity: 1, scale: down ? 0.85 : 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
        />
      </motion.div>
      <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference" aria-hidden="true">
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>
    </>
  )
}

/** Pulls its child gently toward the pointer. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(0, { stiffness: 260, damping: 18 })
  const y = useSpring(0, { stiffness: 260, damping: 18 })
  const onMove = (e: MouseEvent) => {
    if (!finePointer() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={onMove} onMouseLeave={reset} className={`inline-block ${className ?? ''}`}>
      {children}
    </motion.div>
  )
}

/** 3D tilt + spotlight that follows the pointer. */
export function Tilt({ children, className, max = 8, glare = true }: { children: ReactNode; className?: string; max?: number; glare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 200, damping: 20 })
  const gx = useTransform(px, (v) => v * 100)
  const gy = useTransform(py, (v) => v * 100)
  const bg = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgba(34,211,238,0.16), transparent 45%)`

  const onMove = (e: MouseEvent) => {
    if (reduce || !finePointer() || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`relative ${className ?? ''}`}
    >
      {children}
      {glare && !reduce && <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: bg }} aria-hidden="true" />}
    </motion.div>
  )
}

/** Splits a line into words that rise in one after another. */
export function SplitWords({ text, className, wordClassName = '', delay = 0, as: Tag = 'span' }: { text: string; className?: string; wordClassName?: string; delay?: number; as?: 'span' | 'h2' | 'p' }) {
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, delay: delay + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Endless horizontal band of words; speeds up with scroll velocity. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="group relative flex overflow-hidden border-y border-white/10 bg-ink-900 py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-label={items.join(', ')}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]" aria-hidden="true">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-3xl text-white/80 sm:text-4xl">
              {t}
              <span className="h-2 w-2 rotate-45" style={{ background: ["#22D3EE", "#A78BFA", "#FB7185", "#FBBF24", "#34D399", "#60A5FA"][i % 6] }} />
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
