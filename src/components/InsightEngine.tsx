import { useEffect, useRef, useState } from 'react'
import { process } from '../content'

/**
 * "From data to decision" — the hero visual.
 * Coloured signals enter on the left as noise (her real inputs: interviews, road tests,
 * tickets, research), pass through her four working stages, lose their noise and
 * converge into one clear decision on the right. The pointer pushes signals aside.
 */

const inputs = [
  { label: 'User interviews', y: 0.16, color: '#22D3EE' },
  { label: 'Road tests', y: 0.34, color: '#34D399' },
  { label: 'Jira tickets', y: 0.52, color: '#A78BFA' },
  { label: 'Market research', y: 0.7, color: '#FBBF24' },
  { label: 'Competitive research', y: 0.86, color: '#FB7185' },
]
const GATES = [0.42, 0.56, 0.7, 0.83] // x of each stage, as a fraction of width
const DECISION = { x: 0.94, y: 0.5 }
const START_X = 0.29

type P = { x: number; y: number; px: number; py: number; vx: number; seed: number; color: string; y0: number; life: number }

function hexA(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

export function InsightEngine() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [pulse, setPulse] = useState([0, 0, 0, 0])

  useEffect(() => {
    const cv = canvas.current!
    const box = wrap.current!
    const ctx = cv.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, dpr = 1, raf = 0, running = true, t = 0
    const mouse = { x: -9999, y: -9999 }
    const ps: P[] = []
    const gateHits = [0, 0, 0, 0]

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      W = box.clientWidth
      H = box.clientHeight
      cv.width = W * dpr
      cv.height = H * dpr
      cv.style.width = W + 'px'
      cv.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(box)
    resize()

    const spawn = () => {
      const src = inputs[(Math.random() * inputs.length) | 0]
      const y = src.y * H + (Math.random() - 0.5) * 18
      const x = START_X * W - 10
      ps.push({ x, y, px: x, py: y, vx: 1.6 + Math.random() * 1.6, seed: Math.random() * 1000, color: src.color, y0: y, life: 0 })
    }

    const step = () => {
      t += 1
      if (ps.length < 200 && Math.random() < 0.8) spawn()
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]
        p.px = p.x
        p.py = p.y
        p.life++
        const fx = (p.x - START_X * W) / ((DECISION.x - START_X) * W) // 0 → 1 progress
        const k = Math.max(0, Math.min(1, fx))
        // noise fades as the signal is understood
        const noise = (1 - k) ** 1.6 * 1.6
        const targetY = p.y0 + (DECISION.y * H - p.y0) * (k * k * (3 - 2 * k))
        p.y += (targetY - p.y) * 0.08 + Math.sin(p.seed + t * 0.09) * noise
        p.x += p.vx * (0.8 + k * 1.2)
        // pointer pushes signals aside
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < 6400) {
          const f = (1 - d2 / 6400) * 3
          const d = Math.sqrt(d2) || 1
          p.x += (dx / d) * f * 0.4
          p.y += (dy / d) * f
        }
        GATES.forEach((g, gi) => {
          if (p.px < g * W && p.x >= g * W) gateHits[gi]++
        })
        if (p.x >= DECISION.x * W - 4) {
          ps.splice(i, 1)
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const cy = DECISION.y * H
      // guide rails: one faint curve from each input to the decision
      ctx.lineWidth = 1
      inputs.forEach((s) => {
        ctx.beginPath()
        ctx.moveTo(START_X * W, s.y * H)
        ctx.bezierCurveTo(W * 0.55, s.y * H, W * 0.7, cy, DECISION.x * W, cy)
        ctx.strokeStyle = hexA(s.color, 0.12)
        ctx.stroke()
      })
      // stage gates
      GATES.forEach((g, gi) => {
        const x = g * W
        const c = process[gi].color
        const grad = ctx.createLinearGradient(0, cy - H * 0.36, 0, cy + H * 0.36)
        grad.addColorStop(0, hexA(c, 0))
        grad.addColorStop(0.5, hexA(c, 0.5))
        grad.addColorStop(1, hexA(c, 0))
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(x, cy - H * (0.38 - gi * 0.07))
        ctx.lineTo(x, cy + H * (0.38 - gi * 0.07))
        ctx.stroke()
      })
      // signals
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      for (const p of ps) {
        const a = Math.min(1, p.life / 12)
        const sx0 = p.px - (p.x - p.px) * 5, sy0 = p.py - (p.y - p.py) * 5
        ctx.strokeStyle = hexA(p.color, 0.18 * a)
        ctx.lineWidth = 7
        ctx.beginPath()
        ctx.moveTo(sx0, sy0)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
        ctx.strokeStyle = hexA(p.color, 0.9 * a)
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(p.px - (p.x - p.px) * 5, p.py - (p.y - p.py) * 5)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
      }
      // decision node
      const pr = 16 + Math.sin(t * 0.06) * 2.5
      const g2 = ctx.createRadialGradient(DECISION.x * W, cy, 0, DECISION.x * W, cy, pr * 4)
      g2.addColorStop(0, 'rgba(255,255,255,0.95)')
      g2.addColorStop(0.18, 'rgba(165,243,252,0.85)')
      g2.addColorStop(0.5, 'rgba(167,139,250,0.25)')
      g2.addColorStop(1, 'rgba(167,139,250,0)')
      ctx.fillStyle = g2
      ctx.beginPath()
      ctx.arc(DECISION.x * W, cy, pr * 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalCompositeOperation = 'source-over'
    }

    // throttle React updates
    let lastUi = 0
    const loop = (now: number) => {
      if (!running) return
      step()
      draw()
      if (now - lastUi > 180) {
        lastUi = now
        setPulse([...gateHits])
      }
      raf = requestAnimationFrame(loop)
    }

    if (reduce) {
      for (let i = 0; i < 420; i++) step()
      draw()
    } else raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => {
      if (reduce) return
      if (e.isIntersecting && !running) {
        running = true
        raf = requestAnimationFrame(loop)
      } else if (!e.isIntersecting) {
        running = false
        cancelAnimationFrame(raf)
      }
    })
    io.observe(box)

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = mouse.y = -9999
    }
    box.addEventListener('pointermove', onMove)
    box.addEventListener('pointerleave', onLeave)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      box.removeEventListener('pointermove', onMove)
      box.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={wrap}
      className="relative aspect-[1/1.02] w-full select-none sm:aspect-[1.15/1]"
      role="img"
      aria-label="Animated diagram: signals from user interviews, road tests, Jira tickets, market research and competitive research pass through Discover, Investigate, Validate and Communicate, and converge into one decision."
    >
      <canvas ref={canvas} className="absolute inset-0" />

      {/* input labels */}
      {inputs.map((s) => (
        <span
          key={s.label}
          className="absolute left-0 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-[3px] text-[10.5px] font-medium sm:px-2.5 sm:text-[12px]"
          style={{ top: `${s.y * 100}%`, borderColor: hexA(s.color, 0.4), color: s.color, background: hexA(s.color, 0.08) }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />
          {s.label}
        </span>
      ))}

      {/* stage labels */}
      {process.map((s, i) => (
        <span
          key={s.key}
          className="absolute flex -translate-x-1/2 flex-col items-center gap-1 text-center"
          style={{ left: `${GATES[i] * 100}%`, top: `${(0.5 + 0.38 - i * 0.07) * 100 + 2}%` }}
        >
          <span
            className="h-2 w-2 rounded-full transition-transform duration-200"
            style={{ background: s.color, boxShadow: `0 0 14px ${s.color}`, transform: `scale(${1 + (pulse[i] % 2) * 0.6})` }}
          />
          <span className="text-[10px] font-semibold sm:text-[12px]" style={{ color: s.color }}>{s.name}</span>
        </span>
      ))}

      {/* decision label */}
      <span className="absolute -translate-x-1/2 text-center" style={{ left: `${DECISION.x * 100 - 2}%`, top: '58%' }}>
        <span className="block text-[11px] font-semibold text-white sm:text-[13px]">Decision</span>
        <span className="block text-[10px] text-white/45 sm:text-[11px]">one clear answer</span>
      </span>
    </div>
  )
}
