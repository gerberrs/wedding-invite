import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config } from '../config'

/** Section 4: each word darkens from pale grey to brown, scrubbed to scroll. */
export function InviteLine({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null)
  const words = config.inviteLine.split(/\s+/)

  useGSAP(
    () => {
      if (reduced) return
      gsap.fromTo(
        '.invite-word',
        { color: '#D3CABE' },
        {
          color: '#3B2A22',
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 55%', scrub: true },
        },
      )
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section ref={root} className="flex min-h-[85svh] flex-col items-center justify-center px-6 py-28 md:py-40">
      <p className="max-w-[18ch] text-center font-serif text-[2.4rem] font-light leading-[1.15] text-ink md:max-w-[22ch] md:text-7xl">
        {words.map((w, i) => (
          <span key={i} className="invite-word">
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </p>
      <p className="body-copy mt-10 max-w-md text-center text-lg">{config.inviteNote}</p>
      <p className="mt-4 text-center font-serif text-2xl md:text-3xl">{config.fullNames}</p>
    </section>
  )
}
