import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Copy, Mail, MapPin, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { profile } from '../content'
import { LinkedInIcon } from '../components/Icons'
import { Reveal } from '../components/Reveal'
import { Aurora } from '../components/Aurora'

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'mailto' } | { kind: 'error'; msg: string }

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard refused; the address is visible on screen */
    }
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (!form.name.trim()) errs.name = 'Please add your name.'
    if (!emailOk(form.email)) errs.email = 'Please add a valid email address.'
    if (form.message.trim().length < 10) errs.message = 'Please write a short message (10+ characters).'
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (profile.formEndpoint) {
      setStatus({ kind: 'sending' })
      try {
        const r = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!r.ok) throw new Error(String(r.status))
        setStatus({ kind: 'sent' })
        setForm({ name: '', email: '', message: '' })
      } catch {
        setStatus({ kind: 'error', msg: `The message couldn’t be sent. Please email ${profile.email} directly.` })
      }
      return
    }

    // No form service configured: hand the message to the visitor's email app.
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus({ kind: 'mailto' })
  }

  const field =
    'w-full rounded-xl border bg-white/[0.04] px-4 py-3.5 text-[16px] text-white placeholder:text-white/35 outline-none transition focus:border-signal focus:bg-white/[0.07] focus:ring-4 focus:ring-signal/15'

  return (
    <section id="contact" className="section on-dark relative isolate overflow-hidden bg-ink text-white">
      <Aurora intensity={0.8} />

      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="kicker">Contact</p>
          <h2 className="mt-4 font-display text-[2.8rem] leading-[1.02] sm:text-7xl">
            Let’s talk about the{' '}
            <span className="animate-shimmer bg-[linear-gradient(100deg,#22D3EE,#A78BFA,#FB7185,#FBBF24,#22D3EE)] bg-[length:300%_100%] bg-clip-text italic text-transparent">problem</span> you’re solving.
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-white/65">
            I’m always glad to hear from recruiters, hiring managers and people working in business analysis, product and analytics.
          </p>

          <ul className="mt-10 space-y-3">
            <li className="flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="group inline-flex min-h-[44px] items-center gap-3 text-[17px] hover:text-signal">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 group-hover:border-signal"><Mail className="h-4 w-4" /></span>
                <span className="break-all">{profile.email}</span>
              </a>
              <button onClick={copy} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 px-3 text-[13px] text-white/70 hover:border-white/40 hover:text-white" aria-label="Copy email address">
                {copied ? <Check className="h-3.5 w-3.5 text-signal" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="group inline-flex min-h-[44px] items-center gap-3 text-[17px] hover:text-signal">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 group-hover:border-signal"><LinkedInIcon /></span>
                linkedin.com/in/riyaza-kuthubdeen
              </a>
            </li>
            <li className="inline-flex items-center gap-3 text-[17px] text-white/70">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15"><MapPin className="h-4 w-4" /></span>
              {profile.location}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="relative rounded-3xl border border-white/10 bg-ink-900/70 p-6 shadow-[0_40px_100px_-40px_rgba(167,139,250,0.6)] backdrop-blur-xl sm:p-9">
            <h3 className="text-[19px] font-semibold">Send a message</h3>
            <div className="mt-6 space-y-5">
              {(
                [
                  ['name', 'Your name', 'text', 'name'],
                  ['email', 'Email address', 'email', 'email'],
                ] as const
              ).map(([k, label, type, ac]) => (
                <div key={k}>
                  <label htmlFor={`f-${k}`} className="mb-2 block text-sm text-white/70">{label}</label>
                  <input
                    id={`f-${k}`}
                    type={type}
                    autoComplete={ac}
                    value={form[k]}
                    onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                    aria-invalid={!!errors[k]}
                    aria-describedby={errors[k] ? `e-${k}` : undefined}
                    className={`${field} ${errors[k] ? 'border-red-400/70' : 'border-white/15'}`}
                  />
                  {errors[k] && <p id={`e-${k}`} className="mt-1.5 text-[13px] text-red-300">{errors[k]}</p>}
                </div>
              ))}
              <div>
                <label htmlFor="f-message" className="mb-2 block text-sm text-white/70">Message</label>
                <textarea
                  id="f-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'e-message' : undefined}
                  className={`${field} resize-y ${errors.message ? 'border-red-400/70' : 'border-white/15'}`}
                  placeholder="A role, a project, or a question…"
                />
                {errors.message && <p id="e-message" className="mt-1.5 text-[13px] text-red-300">{errors.message}</p>}
              </div>
            </div>

            <button type="submit" disabled={status.kind === 'sending'} className="btn-primary group mt-7 w-full disabled:opacity-60 sm:w-auto">
              {status.kind === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {profile.formEndpoint ? 'Send message' : 'Write the email'}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <div aria-live="polite" className="min-h-[24px]">
              <AnimatePresence>
                {status.kind !== 'idle' && status.kind !== 'sending' && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 text-[14px] leading-relaxed ${status.kind === 'error' ? 'text-red-300' : 'text-white/70'}`}
                  >
                    {status.kind === 'sent' && 'Thank you. Your message has been sent.'}
                    {status.kind === 'mailto' && `Your email app should open with the message ready to send. If it didn’t, email ${profile.email} directly.`}
                    {status.kind === 'error' && status.msg}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
