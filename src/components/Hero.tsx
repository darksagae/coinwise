import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import HeroContent from './HeroContent'
import VideoBackground from './VideoBackground'

type HeroProps = {
  onVideoReady: () => void
}

function Hero({ onVideoReady }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const readyRef = useRef(false)

  useEffect(() => {
    // Animate hero content when mounted (header animated in App)
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.to('.gsap-hero-eyebrow', { y: 0, opacity: 1, duration: 1, delay: 0.3 }, 0)
        .to('.gsap-hero-heading', { y: 0, opacity: 1, duration: 1, delay: 0.4 }, 0)
        .to('.gsap-hero-paragraph', { y: 0, opacity: 1, duration: 1, delay: 0.5 }, 0)
        .to('.gsap-hero-buttons', { y: 0, opacity: 1, duration: 1, delay: 0.6 }, 0)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const signal = () => {
    if (readyRef.current) return
    readyRef.current = true
    onVideoReady()
  }

  useEffect(() => {
    const id = window.setTimeout(signal, 800)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-dvh overflow-hidden"
    >
      <VideoBackground onVideoReady={signal} />
      <HeroContent />
    </section>
  )
}

export default Hero
