import { useEffect, useRef, useState } from 'react'
import { config } from '../config'

/** Optional background music. Hidden unless /public/music.mp3 (config.music) exists. Off by default. */
export function MusicToggle({ visible }: { visible: boolean }) {
  const [available, setAvailable] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audio = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(config.music, { method: 'HEAD', signal: ctrl.signal })
      .then((r) => setAvailable(r.ok && (r.headers.get('content-type') ?? '').startsWith('audio')))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  useEffect(() => () => audio.current?.pause(), [])

  const toggle = async () => {
    if (!audio.current) {
      audio.current = new Audio(config.music)
      audio.current.loop = true
      audio.current.volume = 0.45
    }
    if (playing) {
      audio.current.pause()
      setPlaying(false)
    } else {
      try {
        await audio.current.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    }
  }

  if (!available || !visible) return null

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? 'Pause music' : 'Play music'}
      className="fixed bottom-4 right-4 z-50 grid h-11 w-11 place-items-center rounded-full bg-cream/85 text-ink shadow-soft backdrop-blur transition-colors hover:bg-cream md:bottom-6 md:right-6"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M9 18V6l10-2v12" strokeLinejoin="round" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="16" r="2.5" />
        {!playing && <path d="M3 3l18 18" strokeLinecap="round" />}
      </svg>
    </button>
  )
}
