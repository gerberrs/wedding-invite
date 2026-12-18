import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './lib/gsap'
import { useReducedMotion } from './hooks/useReducedMotion'
import { Intro } from './components/Intro'
import { HeroCollage } from './components/HeroCollage'
import { InviteLine } from './components/InviteLine'
import { LoveStory } from './components/LoveStory'
import { DateCountdown } from './components/DateCountdown'
import { Venue } from './components/Venue'
import { Verse, Entourage, DressCode, GiftGuide } from './components/Details'
import { Closing } from './components/Closing'
import { MusicToggle } from './components/MusicToggle'

export default function App() {
  const reduced = useReducedMotion()
  const [entered, setEntered] = useState(false)
  const lenis = useRef<Lenis | null>(null)

  // Always open at the top, behind the intro.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (reduced) return
    const instance = new Lenis({ lerp: 0.1 })
    instance.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    lenis.current = instance
    return () => {
      gsap.ticker.remove(raf)
      instance.destroy()
      lenis.current = null
    }
  }, [reduced])

  // Lock scrolling until the guest presses "enter".
  useEffect(() => {
    document.documentElement.classList.toggle('scroll-locked', !entered)
    if (entered) {
      lenis.current?.start()
      // Removing the lock can change the scrollbar width; re-measure triggers.
      requestAnimationFrame(() => ScrollTrigger.refresh())
    } else {
      lenis.current?.stop()
    }
  }, [entered, reduced])

  // Re-measure once fonts and late images have settled the layout.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      <Intro reduced={reduced} onEnter={() => setEntered(true)} />
      <main>
        <HeroCollage entered={entered} reduced={reduced} />
        <Verse text="What therefore God has joined together, let no man separate." cite="Mark 10:9" />
        <InviteLine reduced={reduced} />
        <LoveStory reduced={reduced} />
        <DateCountdown reduced={reduced} />
        <Venue reduced={reduced} />
        <Verse text="...for where you go, I will go; and where you stay, I will stay. Your people will be my people, and your God my God." cite="Ruth 1:16" />
        <Entourage />
        <Verse text="Love is patient and is kind... bears all things, believes all things, hopes all things, endures all things." cite="1 Corinthians 13:4, 7" />
        <DressCode />
        <GiftGuide />
        <Closing reduced={reduced} />
      </main>
      <MusicToggle visible={entered} />
    </>
  )
}
