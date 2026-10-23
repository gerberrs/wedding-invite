import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { coupleNames } from '../config'

const LINE = `${coupleNames.toLowerCase()} welcome you to...`

type Props = { reduced: boolean; onEnter: () => void }

/** Dark overlay that types its line, then fades away to reveal the hero. Page scroll is locked until "enter". */
export function Intro({ reduced, onEnter }: Props) {
  const overlay = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState(reduced ? LINE.length : 0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const done = typed >= LINE.length

  useEffect(() => {
    if (done) return
    // Slight pause before the first letter, then a steady, hand-typed rhythm.
    const delay = typed === 0 ? 700 : LINE[typed - 1] === ' ' ? 90 : 60
    const id = window.setTimeout(() => setTyped((n) => n + 1), delay)
    return () => window.clearTimeout(id)
  }, [typed, done])

  const enter = () => {
    if (leaving) return
    setLeaving(true)
    onEnter()
    if (reduced || !overlay.current) {
      setGone(true)
      return
    }
    gsap.to(overlay.current, { autoAlpha: 0, duration: 1, ease: 'power2.inOut', onComplete: () => setGone(true) })
  }

  if (gone) return null

  return (
    <div
      ref={overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
      className="fixed inset-0 z-[60] flex touch-none flex-col items-center justify-center bg-night px-8 text-center text-cream"
    >
      <p className="font-serif text-2xl font-light italic leading-snug md:text-4xl" aria-label={LINE}>
        <span aria-hidden="true">
          {LINE.slice(0, typed)}
          <span className="invisible">{LINE.slice(typed)}</span>
        </span>
      </p>
      <button
        type="button"
        onClick={enter}
        tabIndex={done ? 0 : -1}
        className={`mt-10 border-b border-cream/40 pb-1 font-serif text-sm tracking-[0.35em] text-cream/80 transition-[opacity,color,border-color] duration-1000 hover:border-cream hover:text-cream focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-cream/50 ${
          done ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        enter
      </button>
    </div>
  )
}
