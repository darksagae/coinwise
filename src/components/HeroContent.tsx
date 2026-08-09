import { ArrowRight, Shield } from 'lucide-react'

type HeroContentProps = {
  className?: string
}

function HeroContent({ className = '' }: HeroContentProps) {
  return (
    <div
      className={`relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center mt-[-100px] ${className}`}
    >
      <div className="gsap-hero-eyebrow mb-6 inline-flex translate-y-12 items-center space-x-3 rounded-full border border-white/50 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-secondary opacity-0 shadow-sm backdrop-blur-md">
        <Shield size={14} className="text-brand-accent" aria-hidden />
        <span>SECURE • SIMPLE • FUTURE</span>
      </div>

      <h1 className="gsap-hero-heading mb-6 translate-y-12 text-6xl font-extrabold leading-[1.05] tracking-tight text-brand-primary opacity-0 md:text-[80px]">
        Build{' '}
        <span className="bg-gradient-to-r from-[#D4AF37] to-[#c58528] bg-clip-text text-transparent">
          Crypto
        </span>{' '}
        Wealth
      </h1>

      <p className="gsap-hero-paragraph mb-6 max-w-md translate-y-12 text-lg font-medium leading-relaxed text-brand-secondary opacity-0 md:text-xl">
        Buy, trade, and grow your digital assets with a secure and trusted
        platform.
      </p>

      <div className="gsap-hero-buttons flex translate-y-12 flex-col space-y-4 opacity-0 sm:flex-row sm:space-y-0 sm:space-x-4">
        <a
          href="#get-started"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#c58528] px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-brand-accent/30"
          onClick={(e) => {
            e.preventDefault()
            const el = document.getElementById('get-started')
            if (!el) return
            const top = el.getBoundingClientRect().top + window.scrollY - 88
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
            history.replaceState(null, '', '#get-started')
          }}
        >
          Start Trading
          <ArrowRight size={18} aria-hidden />
        </a>
        <a
          href="#markets"
          className="inline-flex items-center justify-center rounded-full border border-gray-200 bg-white/80 px-8 py-4 font-semibold text-brand-primary backdrop-blur-md transition-all hover:bg-white"
          onClick={(e) => {
            e.preventDefault()
            const el = document.getElementById('markets')
            if (!el) return
            const top = el.getBoundingClientRect().top + window.scrollY - 88
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
            history.replaceState(null, '', '#markets')
          }}
        >
          Explore Assets
        </a>
      </div>
    </div>
  )
}

export default HeroContent
