import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'

export const metadata: Metadata = {
  title: 'About',
  description:
    "Tim and Jason Downey — 20+ years as manufacturer's representative for acoustical and architectural building products in New York's Capital Region and the Northeast.",
}

const timeline = [
  {
    year: '2000s',
    event: "Downey Sales Associates established in New York's Capital Region.",
    detail: "Built on 20+ years of combined experience in architectural building products, Tim founded the firm to give Northeast architects a single, accountable point of contact for acoustical and architectural specification."
  },
  {
    year: 'Growth',
    event: 'Added RealAcoustix and GRG Technologies to the product line.',
    detail: "Expanded the portfolio to cover the full range of acoustical treatment — diffusion, absorption, bass control, and decorative components — giving architects a single call for an entire building's acoustic program."
  },
  {
    year: 'Today',
    event: "Four manufacturers. Two people. 20+ years of regional relationships.",
    detail: "Tim and Jason work directly with architects, designers, and contractors across the Northeast — from preliminary spec consultation through post-installation support."
  },
]

const principles = [
  {
    label: 'Specification first.',
    body: "We write spec language before we write proposals. Our relationship with a project starts with understanding what the building needs, not what we can sell.",
  },
  {
    label: 'One call to the right person.',
    body: "Tim and Jason both have 20+ years in the industry. When you call, you talk to someone who knows your project — not an inside sales rep reading from a catalog.",
  },
  {
    label: 'Long-term relationships over single transactions.',
    body: "Most of our work comes from architects and designers we've worked with for years. We earn that by being right more often than we're convenient.",
  },
  {
    label: 'Technical depth, honestly applied.',
    body: "We know acoustics well enough to tell you when a product won't solve your problem. That honesty is what keeps us in the loop on the next project.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ─────────────────────────────────────────────── */}
      <section className="hero-pad bg-limestone-100">
        <div className="container-site">
          <div className="max-w-3xl">
            <AnimateIn>
              <SectionLabel className="mb-5">About Us</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-6">
                Twenty years of showing up before the spec is written.
              </h1>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                Downey Sales Associates is Tim and Jason Downey — a manufacturer&apos;s
                representative firm based in New York&apos;s Capital Region, with 20+ years of
                experience in acoustical and architectural building products.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── WHO WE ARE ───────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-7">
              <AnimateIn>
                <h2 className="font-display text-graphite-900 mb-6">
                  The case for a rep firm.
                </h2>
                <div className="space-y-5 text-limestone-500 font-sans leading-relaxed">
                  <p>
                    An architect working on a hospital project needs acoustical ceiling panels for
                    patient corridors, wood absorption panels for a conference room, and GRG column
                    covers for the main lobby — three different products, potentially three different
                    manufacturers, three different spec conversations, three different point-of-contact
                    relationships to manage.
                  </p>
                  <p>
                    Or one call to Tim.
                  </p>
                  <p>
                    That&apos;s the rep firm model. We carry multiple complementary manufacturer
                    lines so that a single conversation covers the acoustic and decorative building
                    product scope of an entire project. We know how the products work together,
                    where the trade-offs are, and what the right spec language looks like — because
                    we&apos;ve been doing this for over two decades in this market.
                  </p>
                  <p>
                    The alternative is calling each manufacturer&apos;s inside sales team, which
                    means three separate conversations with people who each know only one product
                    line, who have no incentive to recommend anything other than their own catalog,
                    and who will be gone from that job in two years anyway.
                  </p>
                  <p className="font-medium text-graphite-900">
                    We&apos;re still here because the relationship outlasts any single project.
                  </p>
                </div>
              </AnimateIn>
            </div>

            <div className="lg:col-span-5">
              <AnimateIn delay={0.2} className="bg-limestone-100 border border-limestone-300 rounded-xl p-8">
                <h3 className="font-display text-xl text-graphite-900 mb-6">
                  Products We Represent
                </h3>
                <div className="space-y-6">
                  {[
                    { name: 'MBI', desc: 'Acoustical systems for commercial environments' },
                    { name: 'RealAcoustix', desc: 'Diffusion and absorption products' },
                    { name: 'GRG Technologies', desc: 'Decorative architectural components' },
                    { name: 'Sound Concepts', desc: 'High-performance acoustical panels' },
                  ].map((m) => (
                    <div key={m.name} className="flex items-start gap-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-bronze-500 mt-2 flex-shrink-0" />
                      <div>
                        <p className="font-display text-base text-graphite-900">{m.name}</p>
                        <p className="font-sans text-sm text-limestone-500 mt-0.5">{m.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-limestone-300">
                  <Button href="/products" variant="secondary" className="w-full justify-center">
                    Explore All Products
                  </Button>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── TIM & JASON ──────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-100">
        <div className="container-site">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">The Team</SectionLabel>
            <h2 className="font-display text-graphite-900">Tim &amp; Jason Downey</h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Tim */}
            <AnimateIn>
              <div className="bg-limestone-50 border border-limestone-300 rounded-xl overflow-hidden">
                <div className="h-16 bg-graphite-900" aria-hidden="true" />
                <div className="p-8">
                  <div className="w-16 h-16 rounded-full bg-limestone-200 border-4 border-limestone-50 -mt-12 mb-6 flex items-center justify-center">
                    <svg className="w-7 h-7 text-limestone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-label="Tim Downey">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-graphite-900 mb-1">Tim Downey</h3>
                  <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-bronze-500 mb-5">
                    Principal
                  </p>
                  <p className="text-limestone-500 font-sans text-sm leading-relaxed mb-6">
                    Tim brings 20+ years of experience in architectural and acoustical building
                    products to every project. His approach: understand what the building needs
                    before recommending a product. He&apos;s the point of contact for design
                    consultation, specification development, and project estimating.
                  </p>

                  {/* Placeholder for professional headshot */}
                  <div className="mb-6 p-3 bg-limestone-200 rounded-md border border-limestone-300">
                    <p className="text-xs text-limestone-500 font-sans text-center italic">
                      [ Professional headshot — placeholder ]
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-limestone-300 pt-5">
                    <a
                      href="tel:+15182297594"
                      className="flex items-center gap-2 text-sm text-limestone-500 hover:text-graphite-900 font-sans transition-colors group"
                    >
                      <svg className="w-4 h-4 text-bronze-400 group-hover:text-bronze-500 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                      (518) 229-7594
                    </a>
                    <a
                      href="mailto:Tim@downeysalesassociates.com"
                      className="flex items-center gap-2 text-sm text-limestone-500 hover:text-graphite-900 font-sans transition-colors group"
                    >
                      <svg className="w-4 h-4 text-bronze-400 group-hover:text-bronze-500 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                      Tim@downeysalesassociates.com
                    </a>
                  </div>
                </div>
              </div>
            </AnimateIn>

            {/* Jason */}
            <AnimateIn delay={0.15}>
              <div className="bg-limestone-50 border border-limestone-300 rounded-xl overflow-hidden">
                <div className="h-16 bg-bronze-600" aria-hidden="true" />
                <div className="p-8">
                  <div className="w-16 h-16 rounded-full bg-limestone-200 border-4 border-limestone-50 -mt-12 mb-6 flex items-center justify-center">
                    <svg className="w-7 h-7 text-limestone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-label="Jason Downey">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-graphite-900 mb-1">Jason Downey</h3>
                  <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-bronze-500 mb-5">
                    Principal
                  </p>
                  <p className="text-limestone-500 font-sans text-sm leading-relaxed mb-6">
                    Jason works with architects and general contractors on product selection,
                    project coordination, and field support. His background in the acoustical
                    industry gives him the technical vocabulary to work directly with acoustical
                    consultants and translate performance targets into specific product recommendations.
                  </p>

                  {/* Placeholder for professional headshot */}
                  <div className="mb-6 p-3 bg-limestone-200 rounded-md border border-limestone-300">
                    <p className="text-xs text-limestone-500 font-sans text-center italic">
                      [ Professional headshot — placeholder ]
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 border-t border-limestone-300 pt-5">
                    <a
                      href="tel:+15185424418"
                      className="flex items-center gap-2 text-sm text-limestone-500 hover:text-graphite-900 font-sans transition-colors group"
                    >
                      <svg className="w-4 h-4 text-bronze-400 group-hover:text-bronze-500 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                      (518) 542-4418
                    </a>
                    <a
                      href="mailto:Jason@downeysalesassociates.com"
                      className="flex items-center gap-2 text-sm text-limestone-500 hover:text-graphite-900 font-sans transition-colors group"
                    >
                      <svg className="w-4 h-4 text-bronze-400 group-hover:text-bronze-500 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                      Jason@downeysalesassociates.com
                    </a>
                  </div>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────────────────── */}
      <section className="section-pad bg-graphite-950">
        <div className="container-site">
          <AnimateIn className="mb-12">
            <SectionLabel light className="mb-4">How We Work</SectionLabel>
            <h2 className="font-display text-limestone-50 max-w-xl">
              What 20 years teaches you about specification.
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {principles.map((p, i) => (
              <AnimateIn key={p.label} delay={i * 0.1}>
                <div className="p-7 border border-limestone-100/10 rounded-lg hover:border-bronze-500/30 transition-colors duration-300">
                  <div className="w-5 h-px bg-bronze-500 mb-5" aria-hidden="true" />
                  <h3 className="font-display text-lg text-limestone-100 mb-3">{p.label}</h3>
                  <p className="text-sm text-limestone-400 font-sans leading-relaxed">{p.body}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE TERRITORY ────────────────────────────────────── */}
      <section className="section-pad-sm bg-limestone-200">
        <div className="container-site">
          <AnimateIn>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
              <div>
                <SectionLabel className="mb-3">Service Territory</SectionLabel>
                <h3 className="font-display text-2xl text-graphite-900">
                  Capital Region &amp; Northeast
                </h3>
              </div>
              <div className="sm:border-l sm:border-limestone-300 sm:pl-12">
                <p className="text-limestone-500 font-sans text-sm leading-relaxed max-w-lg">
                  Based in New York&apos;s Capital Region (518 area code), we serve architects,
                  designers, and contractors throughout the Northeast. If you&apos;re specifying
                  a project in this region, we&apos;re your contact.
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-pad-sm bg-limestone-50">
        <div className="container-site flex flex-col sm:flex-row items-center justify-between gap-6">
          <AnimateIn>
            <p className="font-display text-xl text-graphite-900">
              Working on a project that needs acoustical or architectural products?
            </p>
          </AnimateIn>
          <AnimateIn delay={0.15}>
            <Button href="/contact" size="lg">
              Start a Project
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
