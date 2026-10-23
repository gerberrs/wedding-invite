const PICSUM = /^https:\/\/picsum\.photos\/seed\/([^/]+)\/(\d+)\/(\d+)/

/**
 * Builds a srcset for picsum placeholders so phones download small files.
 * Your own photos in /public/images are served as-is: export them at
 * about 1600px on the long edge (see README).
 */
export function responsive(src: string, widths = [480, 800, 1200, 1600]) {
  const m = src.match(PICSUM)
  if (!m) return { src }
  const [, seed, w, h] = m
  const ratio = Number(h) / Number(w)
  const usable = widths.filter((x) => x <= Number(w))
  return {
    src,
    srcSet: usable.map((x) => `https://picsum.photos/seed/${seed}/${x}/${Math.round(x * ratio)} ${x}w`).join(', '),
  }
}
