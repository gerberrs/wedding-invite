import { useRef, useState, type FormEvent } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config } from '../config'
import { deadline } from '../lib/format'

type Status = 'idle' | 'sending' | 'success' | 'error'

const field =
  'w-full rounded-none border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 font-serif text-lg lining-nums text-ink placeholder:text-ink/35 focus:border-ink focus:outline-none focus:ring-0'
const label = 'block font-serif text-xs tracking-[0.25em] text-ink/65'

/** Section 7, second half: the RSVP form, posted to a Google Apps Script web app. */
export function Rsvp({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [attending, setAttending] = useState<'yes' | 'no' | ''>('')

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.rsvp-reveal', {
        autoAlpha: 0,
        y: 30,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('company')) return // honeypot: only bots fill this in

    const url = config.rsvp.scriptUrl.trim()
    if (!url) {
      setStatus('error')
      setError('RSVPs are not connected yet. Please contact the couple directly.')
      return
    }

    const body = new URLSearchParams()
    for (const key of ['name', 'email', 'attending', 'guests', 'dietary', 'message']) {
      body.append(key, String(data.get(key) ?? '').trim())
    }
    if (data.get('attending') === 'no') body.set('guests', '0')

    setStatus('sending')
    setError('')
    try {
      // A form-encoded body keeps this a "simple" request, so Apps Script doesn't need CORS preflight.
      const res = await fetch(url, { method: 'POST', body })
      const json = (await res.json().catch(() => null)) as { result?: string; error?: string } | null
      if (!res.ok || json?.result !== 'success') throw new Error(json?.error || `HTTP ${res.status}`)
      setStatus('success')
    } catch (err) {
      console.error('RSVP failed', err)
      setStatus('error')
      setError('Sorry, something went wrong sending your reply. Please try again in a moment.')
    }
  }

  return (
    <section ref={root} id="rsvp" className="px-6 pb-28 pt-8 md:pb-40">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="rsvp-reveal font-serif text-5xl font-light md:text-7xl">kindly reply</h2>
        <p className="rsvp-reveal body-copy mt-4 text-base md:text-lg">
          please let us know by <span className="italic">{deadline()}</span>
        </p>
      </div>

      <div className="rsvp-reveal mx-auto mt-12 max-w-xl bg-white/70 px-6 py-10 shadow-soft md:px-12 md:py-14">
        {status === 'success' ? (
          <div className="py-10 text-center" role="status">
            <p className="font-script text-5xl">thank you</p>
            <p className="body-copy mt-5 text-lg">
              {attending === 'no'
                ? 'we will miss you, and we are grateful you let us know.'
                : 'your reply is in. we cannot wait to celebrate with you!'}
            </p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-8">
            <div>
              <label htmlFor="name" className={label}>full name</label>
              <input id="name" name="name" required autoComplete="name" className={field} placeholder="your name" />
            </div>
            <div>
              <label htmlFor="email" className={label}>email</label>
              <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className={field} placeholder="you@example.com" />
            </div>

            <fieldset>
              <legend className={label}>will you attend?</legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {(
                  [
                    ['yes', 'joyfully accepts'],
                    ['no', 'regretfully declines'],
                  ] as const
                ).map(([value, text]) => (
                  <label
                    key={value}
                    className={`cursor-pointer border px-3 py-3 text-center font-serif text-base transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                      attending === value ? 'border-ink bg-ink text-cream' : 'border-ink/25 hover:border-ink/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value={value}
                      required
                      className="sr-only"
                      checked={attending === value}
                      onChange={() => setAttending(value)}
                    />
                    {text}
                  </label>
                ))}
              </div>
            </fieldset>

            {attending !== 'no' && (
              <>
                <div>
                  <label htmlFor="guests" className={label}>number of guests (including you)</label>
                  <input
                    id="guests"
                    name="guests"
                    type="number"
                    min={1}
                    max={config.rsvp.maxGuests}
                    defaultValue={1}
                    inputMode="numeric"
                    required={attending === 'yes'}
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="dietary" className={label}>dietary notes</label>
                  <input id="dietary" name="dietary" className={field} placeholder="allergies, vegetarian, ..." />
                </div>
              </>
            )}

            <div>
              <label htmlFor="message" className={label}>a message for the couple</label>
              <textarea id="message" name="message" rows={3} className={`${field} resize-none`} placeholder="optional" />
            </div>

            <div className="hidden" aria-hidden="true">
              <label>
                company <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="min-w-48 bg-ink px-8 py-3.5 font-serif text-base tracking-[0.2em] text-cream transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === 'sending' ? 'sending…' : 'send reply'}
              </button>
              {status === 'error' && (
                <p role="alert" className="mt-5 font-serif text-base text-rose">
                  {error}
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
