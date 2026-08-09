const SECTIONS = [
  {
    id: 'about',
    title: 'About Coinwise',
    body: 'We build a secure, simple path to digital wealth — trusted custody, clear pricing, and tools that put you in control.',
  },
  {
    id: 'services',
    title: 'Services',
    body: 'Spot trading, portfolio tracking, and institutional-grade security — everything you need to buy, hold, and grow crypto.',
  },
  {
    id: 'markets',
    title: 'Markets',
    body: 'Explore top assets with real-time insight. Discover opportunities across Bitcoin, Ethereum, and emerging markets.',
  },
  {
    id: 'pricing',
    title: 'Pricing',
    body: 'Transparent fees with no surprises. Start free, scale when you are ready — plans built for every investor.',
  },
  {
    id: 'contact',
    title: 'Contact',
    body: 'Questions about your account or onboarding? Our support team is here around the clock.',
  },
  {
    id: 'get-started',
    title: 'Get Started',
    body: 'Create your Coinwise account in minutes and start trading with confidence.',
  },
] as const

function SiteSections() {
  return (
    <div className="relative z-10 bg-brand-bg">
      {SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-24 border-t border-gray-100"
        >
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-brand-primary md:text-5xl">
              {section.title}
            </h2>
            <p className="max-w-2xl text-lg font-medium leading-relaxed text-brand-secondary md:text-xl">
              {section.body}
            </p>
            {section.id === 'get-started' && (
              <a
                href="#home"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#c58528] px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-brand-accent/30"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
                  history.replaceState(null, '', '#home')
                }}
              >
                Back to top
              </a>
            )}
            {section.id === 'markets' && (
              <a
                href="#get-started"
                className="mt-8 inline-flex items-center justify-center rounded-full border border-gray-200 bg-white px-8 py-4 font-semibold text-brand-primary transition-all hover:bg-brand-bg"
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
              </a>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}

export default SiteSections
