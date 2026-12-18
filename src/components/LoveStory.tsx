import { useMemo, useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config } from '../config'
import { seeded } from '../lib/random'
import { Polaroid } from './Polaroid'

const STACK_SIZES = '(min-width: 768px) 26vw, 62vw'

/**
 * Section 5, pinned. The heading rises and settles at the top, then each
 * scroll step lifts the top polaroid away to reveal the next.
 */
export function LoveStory({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null)
  const { heading, text, photos } = config.story

  // Small tilts, alternating sides so the stack looks hand-placed.
  const rotations = useMemo(() => {
    const rnd = seeded(23)
    return photos.map((_, i) => (i % 2 ? 1 : -1) * (1.5 + rnd() * 4.5))
  }, [photos])

  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(root)
      const cards = q('.story-card')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${(cards.length + 2) * window.innerHeight * 0.7}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })

      tl.fromTo(
        q('.story-heading'),
        { y: () => window.innerHeight * 0.42, scale: () => (window.innerWidth < 768 ? 1.25 : 1.7), autoAlpha: 0 },
        { y: () => window.innerHeight * 0.3, autoAlpha: 1, duration: 0.7, ease: 'power2.out' },
      )
        .to(q('.story-heading'), { y: 0, scale: 1, duration: 0.9, ease: 'power2.inOut' })
        .fromTo(q('.story-stack'), { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
        .fromTo(q('.story-text'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '<0.15')

      // Every card but the last one leaves; the last stays as the final frame.
      cards.slice(0, -1).forEach((card, i) => {
        tl.to(
          card,
          {
            y: () => -window.innerHeight * 1.1,
            rotation: (i % 2 ? 1 : -1) * 10,
            duration: 1,
            ease: 'power1.in',
          },
          '+=0.3',
        )
      })
      tl.to({}, { duration: 0.4 })
    },
    { scope: root, dependencies: [reduced] },
  )

  const paragraph = text && <p className="body-copy max-w-[34ch] text-[15px] md:text-lg">{text}</p>

  if (reduced) {
    return (
      <section className="px-6 py-24 md:py-32">
        <h2 className="text-center font-serif text-5xl font-light md:text-7xl">{heading}</h2>
        <div className="mx-auto mt-10 flex max-w-xl justify-center text-center">{paragraph}</div>
        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-6 md:grid-cols-3 md:gap-10">
          {photos.map((p, i) => (
            <Polaroid key={p.src} picture={p} rotation={rotations[i]} sizes="(min-width: 768px) 30vw, 45vw" />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section ref={root} className="relative h-svh overflow-hidden" aria-label={heading}>
      <h2 className="story-heading absolute inset-x-0 top-[6svh] text-center font-serif text-5xl font-light md:top-[8svh] md:text-7xl">
        {heading}
      </h2>

      <div className="absolute inset-x-0 bottom-[4svh] top-[19svh] flex flex-col items-center justify-center gap-7 px-6 md:top-[22svh] md:grid md:grid-cols-[1fr_auto_1fr] md:gap-14 md:px-12">
        <div className="story-text order-2 text-center md:order-1 md:justify-self-end md:text-left">{paragraph}</div>

        <div className="story-stack relative order-1 w-[min(62vw,40svh)] md:order-2 md:w-[min(26vw,50svh)]">
          {photos.map((p, i) => (
            <Polaroid
              key={p.src}
              picture={p}
              sizes={STACK_SIZES}
              rotation={rotations[i]}
              className={`story-card ${i === photos.length - 1 ? 'relative' : 'absolute inset-0'}`}
              style={{ zIndex: photos.length - i }}
            />
          ))}
        </div>

        <div className="hidden md:order-3 md:block" />
      </div>
    </section>
  )
}
