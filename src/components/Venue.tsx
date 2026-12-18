import { useMemo, useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { config } from '../config'
import { mapsUrl } from '../lib/format'
import { seeded } from '../lib/random'
import { Photo } from './Photo'
import { Rings } from './Rings'

/** An SVG mask with slightly ragged, torn-paper edges, stretched over the image. */
function tornMask(seed: number) {
  const rnd = seeded(seed)
  const edge = () => (rnd() < 0.12 ? 1.2 + rnd() * 1.6 : rnd() * 1.1)
  const pts: string[] = []
  const H = 64
  const V = 44
  for (let i = 0; i <= H; i++) pts.push(`${((i / H) * 100).toFixed(2)} ${edge().toFixed(2)}`)
  for (let i = 1; i <= V; i++) pts.push(`${(100 - edge()).toFixed(2)} ${((i / V) * 100).toFixed(2)}`)
  for (let i = H - 1; i >= 0; i--) pts.push(`${((i / H) * 100).toFixed(2)} ${(100 - edge()).toFixed(2)}`)
  for (let i = V - 1; i >= 1; i--) pts.push(`${edge().toFixed(2)} ${((i / V) * 100).toFixed(2)}`)
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='M${pts.join('L')}Z'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

/** Section 7, first half: the venue photo, name, address and directions. */
export function Venue({ reduced }: { reduced: boolean }) {
  const root = useRef<HTMLElement>(null)
  const mask = useMemo(() => tornMask(11), [])

  useGSAP(
    () => {
      if (reduced) return
      gsap.fromTo(
        '.venue-image',
        { scale: 0.9, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.venue-image', start: 'top 95%', end: 'center 55%', scrub: 0.6 },
        },
      )
      gsap.utils.toArray<HTMLElement>('.venue-reveal').forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 24,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section ref={root} id="venue" className="px-6 pb-20 pt-16 text-center md:pb-28">
      <div className="venue-image mx-auto max-w-4xl will-change-transform">
        <div className="drop-shadow-[0_18px_30px_rgba(59,42,34,0.18)]">
          <div
            className="aspect-[4/3] overflow-hidden md:aspect-[16/10]"
            style={{ maskImage: mask, WebkitMaskImage: mask, maskSize: '100% 100%', WebkitMaskSize: '100% 100%' }}
          >
            <Photo
              picture={config.venue.image}
              sizes="(min-width: 960px) 900px, 92vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      <Rings className="venue-reveal mx-auto mt-14 h-12 w-16" />
      <p className="venue-reveal mt-6 font-serif text-xs tracking-[0.35em] text-ink/60">The venue</p>
      <h2 className="venue-reveal mt-3 font-serif text-4xl font-light md:text-6xl">{config.venue.name.toLowerCase()}</h2>
      <p className="venue-reveal body-copy mx-auto mt-4 max-w-sm text-base md:text-lg">{config.venue.address}</p>
      <a
        href={mapsUrl()}
        target="_blank"
        rel="noreferrer"
        className="venue-reveal mt-7 inline-flex items-center gap-2 border-b border-ink/30 pb-1 font-serif text-base italic transition-colors hover:border-ink"
      >
        Get directions
        <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}
