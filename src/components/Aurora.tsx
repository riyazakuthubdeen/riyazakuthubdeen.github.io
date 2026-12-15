/** Slow-moving colour fields behind dark sections. Pure CSS, paused under reduced motion. */
export function Aurora({ className = '', intensity = 1 }: { className?: string; intensity?: number }) {
  const o = (v: number) => Math.min(1, v * intensity)
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute -left-[10%] top-[-20%] h-[70vmax] w-[70vmax] animate-drift1 rounded-full blur-[110px]" style={{ background: `radial-gradient(circle, rgba(34,211,238,${o(0.28)}), transparent 60%)` }} />
      <div className="absolute right-[-15%] top-[-10%] h-[65vmax] w-[65vmax] animate-drift2 rounded-full blur-[110px]" style={{ background: `radial-gradient(circle, rgba(167,139,250,${o(0.32)}), transparent 60%)` }} />
      <div className="absolute bottom-[-30%] left-[25%] h-[60vmax] w-[60vmax] animate-drift3 rounded-full blur-[120px]" style={{ background: `radial-gradient(circle, rgba(251,113,133,${o(0.22)}), transparent 60%)` }} />
      <div className="absolute bottom-[-20%] right-[5%] h-[45vmax] w-[45vmax] animate-drift1 rounded-full blur-[110px] [animation-delay:-9s]" style={{ background: `radial-gradient(circle, rgba(52,211,153,${o(0.18)}), transparent 60%)` }} />
      <div className="grid-dots absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
    </div>
  )
}
