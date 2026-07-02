import Link from 'next/link'
import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { markets } from '@/data/markets'
import { products } from '@/data/products'

export const metadata: Metadata = {
  title: 'Markets Served',
  description:
    'Acoustical and architectural building solutions for healthcare, education, corporate, hospitality, performing arts, and government projects across the Northeast.',
}

const marketIcons: Record<string, React.ReactNode> = {
  healthcare: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  ),
  education: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
    </svg>
  ),
  corporate: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
  hospitality: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  ),
  performingarts: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
    </svg>
  ),
  government: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
    </svg>
  ),
}

export default function MarketsPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero-pad bg-limestone-100">
        <div className="container-site">
          <div className="max-w-3xl">
            <AnimateIn>
              <SectionLabel className="mb-5">Markets We Serve</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-6">
                The right product for how the building actually gets used.
              </h1>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                Acoustical and decorative building products serve different functions in different
                building types. We match products to markets — and can tell you exactly which
                products belong in a hospital corridor versus a university lecture hall versus a
                hotel ballroom.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── MARKETS ──────────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site space-y-20">
          {markets.map((market, i) => (
            <AnimateIn key={market.slug} delay={i * 0.05}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 ${
                  i % 2 === 1 ? 'lg:[direction:rtl]' : ''
                }`}
              >
                {/* Content */}
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg bg-limestone-200 border border-limestone-300 flex items-center justify-center text-limestone-600">
                      {marketIcons[market.icon] || marketIcons['corporate']}
                    </div>
                    <SectionLabel>{market.shortName}</SectionLabel>
                  </div>

                  <h2 className="font-display text-2xl text-graphite-900 mb-4">
                    {market.name}
                  </h2>
                  <p className="text-limestone-500 font-sans leading-relaxed mb-6">
                    {market.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                    <div className="bg-limestone-100 border border-limestone-300 rounded-lg p-5">
                      <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-2.5">
                        The Challenge
                      </p>
                      <p className="text-sm text-limestone-500 font-sans leading-relaxed">
                        {market.challenge}
                      </p>
                    </div>
                    <div className="bg-limestone-100 border border-limestone-300 rounded-lg p-5">
                      <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-bronze-500 mb-2.5">
                        Our Approach
                      </p>
                      <p className="text-sm text-limestone-500 font-sans leading-relaxed">
                        {market.solution}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                      Typical Project Types
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {market.projectTypes.map((pt) => (
                        <span key={pt} className="px-3 py-1.5 text-xs font-sans text-limestone-600 bg-limestone-200 border border-limestone-300 rounded-sm">
                          {pt}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Products sidebar */}
                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6 h-full">
                    <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-5">
                      Relevant Products
                    </p>
                    <div className="space-y-4">
                      {market.relevantProducts.map((slug) => {
                        const product = products.find((p) => p.slug === slug)
                        if (!product) return null
                        return (
                          <Link
                            key={slug}
                            href={`/products/${slug}`}
                            className="group flex items-start gap-4 p-4 bg-limestone-50 border border-limestone-300 rounded-lg hover:border-bronze-300 hover:shadow-card transition-all duration-200"
                          >
                            <div className="flex-1 min-w-0">
                              <p className="font-display text-base text-graphite-900 mb-0.5">
                                {product.name}
                              </p>
                              <p className="text-xs text-limestone-500 font-sans leading-snug">
                                {product.tagline}
                              </p>
                            </div>
                            <svg className="w-4 h-4 text-limestone-400 group-hover:text-bronze-500 flex-shrink-0 transition-colors mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </Link>
                        )
                      })}
                    </div>
                    <div className="mt-5 pt-5 border-t border-limestone-300">
                      <Button href="/contact" variant="secondary" className="w-full justify-center">
                        Discuss a {market.shortName} Project
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {i < markets.length - 1 && (
                <div className="pt-20 border-b border-limestone-300" />
              )}
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-graphite-950">
        <div className="container-site flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <AnimateIn>
            <SectionLabel light className="mb-4">Start a Conversation</SectionLabel>
            <h2 className="font-display text-limestone-50 max-w-xl">
              Tell us about your project. We&apos;ll know which products fit.
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.2} className="flex-shrink-0 flex flex-col sm:flex-row gap-4">
            <Button href="/contact" size="lg">
              Start a Project
            </Button>
            <Button href="/products" variant="dark" size="lg">
              Browse Products
            </Button>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
