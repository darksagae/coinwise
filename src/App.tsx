import { useCallback, useRef } from 'react'
import gsap from 'gsap'
import Header from './components/Header'
import Hero from './components/Hero'
import SiteSections from './components/SiteSections'

function App() {
  const headerRef = useRef<HTMLElement>(null)
  const animatedRef = useRef(false)

  const onVideoReady = useCallback(() => {
    if (animatedRef.current || !headerRef.current) return
    animatedRef.current = true
    gsap.to(headerRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    })
  }, [])

  return (
    <main className="min-h-dvh bg-brand-bg">
      <Header ref={headerRef} />
      <Hero onVideoReady={onVideoReady} />
      <SiteSections />
    </main>
  )
}

export default App
