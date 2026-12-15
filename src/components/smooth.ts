import Lenis from 'lenis'

/** One shared Lenis instance (null when reduced motion is on or before init). */
export let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ autoRaf: true, anchors: { offset: -72 }, lerp: 0.1 })
  document.documentElement.style.scrollBehavior = 'auto'
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -72 })
  else el.scrollIntoView({ behavior: 'smooth' })
  history.replaceState(null, '', `#${id}`)
}

/** Lock page scroll (for dialogs and the mobile menu). */
export function lockScroll(lock: boolean) {
  document.body.style.overflow = lock ? 'hidden' : ''
  if (lock) lenis?.stop()
  else lenis?.start()
}
