import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config } from '../config'
import { Photo } from './Photo'
import { Polaroid } from './Polaroid'

const { partnerOne, partnerTwo } = config.couple

// The card the hero shrinks into. Keep the card box classes and clip insets in sync.
const CARD_BOX = 'inset-x-[9%] inset-y-[22%] md:inset-x-[20%] md:inset-y-[15%]'
const CARD_CLIP = {
  mobile: 'inset(22% 9% 22% 9% round 18px)',
  desktop: 'inset(15% 20% 15% 20% round 24px)',
}
const FULL_CLIP = 'inset(0% 0% 0% 0% round 0px)'

// Where each collage photo overlaps the card, which edge it slides in from, and its resting tilt.
const SLOTS = [
  { pos: '-left-[6%] -top-[14%] md:-left-[9%] md:-top-[10%]', from: -1, rot: -8 },
  { pos: '-right-[6%] -top-[9%] md:-right-[8%] md:-top-[7%]', from: 1, rot: 6 },
  { pos: '-left-[5%] -bottom-[12%] md:-left-[7%] md:-bottom-[11%]', from: -1, rot: 5 },
  { pos: '-right-[7%] -bottom-[15%] md:-right-[9%] md:-bottom-[9%]', from: 1, rot: -7 },
]
const POLAROID_W = 'w-[30%] md:w-[24%]'
const POLAROID_SIZES = '(min-width: 768px) 15vw, 30vw'

function Names({ className = '' }: { className?: string }) {
  return (
    <h1 className={`font-script font-normal leading-[0.9] text-cream ${className}`}>
      <span className="block">{partnerOne}</span>
      <span className="block font-serif text-[0.35em] italic font-light">&amp;</span>
      <span className="block">{partnerTwo}</span>
    </h1>
  )
}

function ScrollHint() {
  return (
    <div className="flex flex-col items-center gap-3 font-serif text-xs tracking-[0.3em] text-cream/85">
      scroll to explore
      <span className="block h-10 w-px overflow-hidden bg-cream/25">
        <span className="scroll-cue block h-1/2 w-px bg-cream" />
      </span>
    </div>
  )
}

/**
 * Sections 2 + 3. The hero photo is the first frame of a pinned collage:
 * scrolling shrinks it into a rounded card, slides four polaroids over its
 * corners, then lets the whole group drift up and away.
 */
export function HeroCollage({ entered, reduced }: { entered: boolean; reduced: boolean }) {
  const root = useRef<HTMLElement>(null)

  // Scroll-scrubbed collage timeline.
  useGSAP(
    () => {
      if (reduced) return
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean }
        const q = gsap.utils.selector(root)
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: '+=380%',
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        tl.to(q('.hero-names'), { autoAlpha: 0, y: -60, duration: 0.6 }, 0)
          .to(q('.hero-hint'), { autoAlpha: 0, duration: 0.25 }, 0)
          .to(q('.hero-shade'), { autoAlpha: 0, duration: 1 }, 0.2)
          .fromTo(
            q('.hero-frame'),
            { clipPath: FULL_CLIP },
            { clipPath: desktop ? CARD_CLIP.desktop : CARD_CLIP.mobile, duration: 1.4, ease: 'power1.inOut' },
            0,
          )
          .fromTo(q('.hero-photo'), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power1.inOut' }, 0)
          .fromTo(q('.card-shadow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.1)

        q('.collage-photo').forEach((el, i) => {
          const slot = SLOTS[i]
          tl.fromTo(
            el,
            { x: () => slot.from * window.innerWidth * 0.75, rotation: slot.from * 14 },
            { x: 0, rotation: 0, duration: 0.8, ease: 'power2.out' },
            1.5 + i * 0.65,
          )
        })

        tl.to({}, { duration: 0.5 }).to(q('.collage-group'), {
          y: () => -window.innerHeight * 0.35,
          autoAlpha: 0,
          duration: 1.2,
          ease: 'power1.in',
        })
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  // Names fade up once the intro overlay lifts.
  useGSAP(
    () => {
      if (reduced) return
      const q = gsap.utils.selector(root)
      if (!entered) {
        gsap.set(q('.hero-names-inner'), { autoAlpha: 0, y: 80 })
        gsap.set(q('.hero-hint-inner'), { autoAlpha: 0 })
        return
      }
      gsap
        .timeline({ delay: 0.45 })
        .fromTo(q('.hero-names-inner'), { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 1.8, ease: 'power3.out' })
        .fromTo(q('.hero-hint-inner'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, '-=0.6')
    },
    { scope: root, dependencies: [entered, reduced] },
  )

  const polaroids = config.images.collage.slice(0, 4).map((picture, i) => (
    <div key={picture.src} className={`collage-photo absolute ${SLOTS[i].pos} ${POLAROID_W}`}>
      <Polaroid picture={picture} sizes={POLAROID_SIZES} rotation={SLOTS[i].rot} />
    </div>
  ))

  if (reduced) {
    return (
      <>
        <section className="relative h-svh overflow-hidden bg-night">
          <Photo picture={config.images.hero} priority className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
          <div className="absolute inset-x-0 bottom-[18%] text-center">
            <Names className="text-[19vw] md:text-[8.5rem]" />
          </div>
          <div className="absolute inset-x-0 bottom-6 flex justify-center">
            <ScrollHint />
          </div>
        </section>
        <section className="relative h-svh overflow-hidden">
          <div className={`absolute ${CARD_BOX}`}>
            <Photo picture={config.images.hero} className="h-full w-full rounded-[18px] object-cover shadow-soft md:rounded-[24px]" />
            {polaroids}
          </div>
        </section>
      </>
    )
  }

  return (
    <section ref={root} className="relative h-svh overflow-hidden" aria-label={`${partnerOne} and ${partnerTwo}`}>
      <div className="collage-group absolute inset-0">
        <div className={`card-shadow absolute ${CARD_BOX} rounded-[18px] shadow-soft md:rounded-[24px]`} />
        <div className="hero-frame absolute inset-0 overflow-hidden bg-night will-change-[clip-path]">
          <Photo
            picture={config.images.hero}
            priority
            className="hero-photo absolute inset-0 h-full w-full object-cover will-change-transform"
          />
          <div className="hero-shade absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20" />
        </div>
        <div className={`absolute ${CARD_BOX}`}>{polaroids}</div>
      </div>

      <div className="hero-names pointer-events-none absolute inset-x-0 bottom-[18%] text-center">
        <div className="hero-names-inner">
          <Names className="text-[19vw] md:text-[8.5rem]" />
        </div>
      </div>
      <div className="hero-hint absolute inset-x-0 bottom-6 flex justify-center">
        <div className="hero-hint-inner">
          <ScrollHint />
        </div>
      </div>
    </section>
  )
}
