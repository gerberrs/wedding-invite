import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config, coupleNames } from '../config'
import { longDate, weekdayTime } from '../lib/format'
import { seeded } from '../lib/random'
import { Polaroid } from './Polaroid'

const TARGET = new Date(config.date).getTime()

function remaining(now: number) {
  const diff = Math.max(0, TARGET - now)
  return {
    done: diff === 0,
    parts: [
      { label: 'days', value: Math.floor(diff / 86_400_000) },
      { label: 'hours', value: Math.floor(diff / 3_600_000) % 24 },
      { label: 'minutes', value: Math.floor(diff / 60_000) % 60 },
      { label: 'seconds', value: Math.floor(diff / 1000) % 60 },
    ],
  }
}

function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const { done, parts } = remaining(now)

  if (done) return <p className="font-serif text-2xl italic">Today is the day!</p>

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-6" role="timer" aria-label="Time until the wedding">
      {parts.map(({ label, value }) => (
        <div key={label} className="min-w-[4.2rem] sm:min-w-[6rem]">
          <div className="font-serif text-4xl font-light lining-nums tabular-nums md:text-6xl">
            {String(value).padStart(label === 'days' ? 1 : 2, '0')}
          </div>
          <div className="mt-1 font-serif text-[11px] tracking-[0.25em] text-ink/60 md:text-xs">{label}</div>
        </div>
      ))}
    </div>
  )
}

/** Section 6: polaroid drop, the date and a live countdown, with drifting confetti. */
export function DateCountdown({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null)

  const confetti = useMemo(() => {
    const rnd = seeded(7)
    const colors = ['#A33B32', '#C2554A', '#3B2A22', '#5A4034']
    return Array.from({ length: 26 }, (_, i) => ({
      left: rnd() * 100,
      top: rnd() * 100,
      size: 4 + rnd() * 8,
      color: colors[i % colors.length],
      speed: 0.3 + rnd() * 1.4,
      drift: 7 + rnd() * 8,
      delay: -rnd() * 10,
      round: rnd() > 0.35,
    }))
  }, [])

  useGSAP(
    () => {
      if (reduced) return
      gsap.fromTo(
        '.date-polaroid',
        { y: () => -window.innerHeight * 0.6, rotation: -18, autoAlpha: 0 },
        {
          y: 0,
          rotation: 0,
          autoAlpha: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: 0.6, invalidateOnRefresh: true },
        },
      )

      gsap.utils.toArray<HTMLElement>('.date-reveal').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 24,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        })
      })

      gsap.utils.toArray<HTMLElement>('.confetti').forEach((el) => {
        gsap.to(el, {
          y: () => -Number(el.dataset.speed) * 180,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section ref={root} className="relative overflow-hidden px-6 py-28 text-center md:py-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {confetti.map((c, i) => (
          <span
            key={i}
            className="confetti absolute"
            data-speed={c.speed}
            style={{ left: `${c.left}%`, top: `${c.top}%` }}
          >
            <span
              className="confetti-drift block"
              style={{
                width: c.size,
                height: c.round ? c.size : c.size * 0.45,
                background: c.color,
                borderRadius: c.round ? '9999px' : '1px',
                opacity: 0.75,
                animationDuration: `${c.drift}s`,
                animationDelay: `${c.delay}s`,
              }}
            />
          </span>
        ))}
      </div>

      <div className="relative">
        <Polaroid
          picture={config.images.datePolaroid}
          sizes="(min-width: 768px) 300px, 62vw"
          rotation={-3}
          className="date-polaroid mx-auto w-[62vw] max-w-[300px]"
        />

        <p className="date-reveal body-copy mx-auto mt-16 max-w-md text-lg italic md:text-xl">
          Please join us for the celebration of
        </p>
        <p className="date-reveal mt-3 font-script text-5xl leading-tight md:text-7xl">{coupleNames}</p>

        <h2 className="date-reveal mt-10 font-serif text-[3.4rem] font-light leading-none lining-nums md:text-[7.5rem]">
          {longDate()}
        </h2>
        <p className="date-reveal body-copy mt-4 text-base tracking-[0.2em] text-ink/70">{weekdayTime()}</p>

        <div className="date-reveal mt-14 flex justify-center">
          <Countdown />
        </div>
      </div>
    </section>
  )
}
