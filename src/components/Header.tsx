import { forwardRef, useEffect, useState, type MouseEvent, type Ref } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Hexagon, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Markets', href: '#markets' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
] as const

export type HeaderHandle = HTMLElement

type HeaderProps = {
  className?: string
}

function scrollToHash(href: string) {
  if (!href.startsWith('#')) return
  const id = href.slice(1)
  const el = document.getElementById(id)
  if (!el) return
  const offset = id === 'home' ? 0 : 88
  const top =
    el.getBoundingClientRect().top +
    (window.scrollY || window.pageYOffset || 0) -
    offset
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  try {
    history.replaceState(null, '', href)
  } catch (_) {
    /* ignore */
  }
}

const Header = forwardRef(function Header(
  { className = '' }: HeaderProps,
  ref: Ref<HeaderHandle>,
) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[]
    if (!sections.length || !('IntersectionObserver' in window)) return
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] },
    )
    sections.forEach((s) => spy.observe(s))
    return () => spy.disconnect()
  }, [])

  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const t = window.setTimeout(() => scrollToHash(hash), 80)
      return () => window.clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const onNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    requestAnimationFrame(() => scrollToHash(href))
  }

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-brand-bg/95 via-brand-bg/70 to-transparent opacity-0 -translate-y-[40px] ${className}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
          aria-label="Coinwise home"
          onClick={(e) => onNav(e, '#home')}
        >
          <Hexagon
            className="h-8 w-8 text-brand-accent"
            strokeWidth={2}
            fill="rgba(212, 175, 55, 0.2)"
            aria-hidden
          />
          <span className="text-2xl font-bold tracking-wide text-brand-primary">
            COINWISE
          </span>
        </a>

        <nav
          className="hidden items-center space-x-10 lg:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1)
            const isActive = active === id
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => onNav(e, link.href)}
                className={`relative text-sm font-medium transition-colors hover:text-brand-accent ${
                  isActive ? 'text-brand-accent' : 'text-brand-primary/80'
                }`}
                data-active={isActive ? 'true' : 'false'}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <a
          href="#get-started"
          onClick={(e) => onNav(e, '#get-started')}
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#c58528] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-brand-accent/30 lg:inline-flex"
        >
          Get Started
          <ArrowRight size={16} aria-hidden />
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full p-2 text-brand-primary transition-colors hover:bg-white/60 lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 w-full border-b border-gray-100 bg-white/95 shadow-xl backdrop-blur-xl lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6"
              aria-label="Mobile"
            >
              {NAV_LINKS.map((link) => {
                const id = link.href.slice(1)
                const isActive = active === id
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-brand-bg hover:text-brand-accent ${
                      isActive ? 'text-brand-accent' : 'text-brand-primary'
                    }`}
                    onClick={(e) => onNav(e, link.href)}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="#get-started"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#c58528] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-brand-accent/30"
                onClick={(e) => onNav(e, '#get-started')}
              >
                Get Started
                <ArrowRight size={16} aria-hidden />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
})

export default Header
