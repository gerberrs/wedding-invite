import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config, coupleNames } from '../config'
import { longDate } from '../lib/format'
import { Photo } from './Photo'

const CLIP = {
  start: { mobile: 'inset(20% 12% 20% 12% round 22px)', desktop: 'inset(18% 24% 18% 24% round 28px)' },
  end: { mobile: 'inset(2% 3% 2% 3% round 14px)', desktop: 'inset(3% 2% 3% 2% round 16px)' },
}

/** Section 8: a black-and-white photo slides up and opens to nearly full width, then the quote appears. */
export function Closing({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (ctx) => {
        const key = (ctx.conditions as { desktop: boolean }).desktop ? 'desktop' : 'mobile'

        // Slide up while the section scrolls into view…
        gsap.fromTo(
          q('.closing-frame'),
          { y: () => window.innerHeight * 0.25 },
          { y: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top top', scrub: 0.6, invalidateOnRefresh: true } },
        )

        // …then pin, open the card and bring in the quote.
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: '+=160%', pin: true, scrub: 0.6 },
          })
          .fromTo(q('.closing-frame'), { clipPath: CLIP.start[key] }, { clipPath: CLIP.end[key], duration: 1, ease: 'power1.inOut' }, 0)
          .fromTo(q('.closing-photo'), { scale: 1.15 }, { scale: 1, duration: 1, ease: 'power1.inOut' }, 0)
          .fromTo(q('.closing-shade'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.55)
          .fromTo(q('.closing-quote'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.7)
          .to({}, { duration: 0.35 })
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <>
      <section ref={root} className="relative h-svh overflow-hidden" aria-label="Closing">
        <div
          className={`closing-frame absolute inset-0 overflow-hidden bg-night ${reduced ? 'm-3 rounded-2xl md:m-6' : 'will-change-[clip-path]'}`}
        >
          <Photo
            picture={config.images.closing}
            sizes="100vw"
            className="closing-photo absolute inset-0 h-full w-full object-cover grayscale"
          />
          <div className="closing-shade absolute inset-0 bg-black/45" />
          <blockquote className="closing-quote absolute inset-0 flex items-center justify-center px-10 text-center">
            <p className="max-w-[20ch] font-serif text-3xl font-light italic leading-snug text-cream md:max-w-[24ch] md:text-6xl">
              “{config.quote}”
            </p>
          </blockquote>
        </div>
      </section>

      <footer className="px-6 py-20 text-center">
        <p className="font-script text-4xl md:text-5xl">{coupleNames}</p>
        <p className="mt-3 font-serif text-sm tracking-[0.3em] text-ink/60">{longDate()}</p>
        <p className="mt-6 font-serif text-base italic text-ink/70">“We love, because he first loved us.” — 1 John 4:19</p>
      </footer>
    </>
  )
}
