import type { ImgHTMLAttributes } from 'react'
import { responsive } from '../lib/images'
import type { Picture } from '../config'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
  picture: Picture
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean
}

export function Photo({ picture, priority, sizes = '100vw', className, ...rest }: Props) {
  const { src, srcSet } = responsive(picture.src)
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={picture.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={className}
      {...rest}
    />
  )
}
