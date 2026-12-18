import type { CSSProperties, Ref } from 'react'
import { Photo } from './Photo'
import type { Picture } from '../config'

type Props = {
  picture: Picture
  sizes: string
  rotation?: number
  className?: string
  style?: CSSProperties
  ref?: Ref<HTMLDivElement>
}

/** White-bordered print, thicker at the bottom, with an optional handwritten caption. */
export function Polaroid({ picture, sizes, rotation = 0, className = '', style, ref }: Props) {
  return (
    <figure
      ref={ref}
      className={`polaroid ${className}`}
      style={{ rotate: `${rotation}deg`, ...style }}
    >
      {/* Padding lives here: % padding resolves against the parent's width, which is the figure. */}
      <div className="polaroid-inner">
        <div className="aspect-[4/5] overflow-hidden bg-cream-deep">
          <Photo picture={picture} sizes={sizes} className="h-full w-full object-cover" />
        </div>
      </div>
      {picture.caption && (
        <figcaption className="absolute inset-x-0 bottom-0 flex h-[16%] items-center justify-center font-script text-[clamp(0.9rem,2.4vw,1.35rem)] leading-none text-ink/80">
          {picture.caption}
        </figcaption>
      )}
    </figure>
  )
}
