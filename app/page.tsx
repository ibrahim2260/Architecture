import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { AnimateIn, StaggerIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { products } from '@/data/products'
import { markets } from '@/data/markets'
import { marketLabel } from '@/data/markets'
import { featuredProjects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Architectural Building Solutions — Capital Region & Northeast',
  description:
    "Downey Sales Associates — manufacturer's representative for acoustical and architectural building products. 20+ years serving architects and designers across the Northeast.",
}

const stats = [
  { value: '20+', label: 'Years in the field' },
  { value: '4', label: 'Manufacturer lines' },
  { value: 'NE', label: 'Capital Region & Northeast' },
]

const whyRepFirm = [
  {
    number: '01',
    heading: 'A consultant, not a catalog.',
    body: "Tim and Jason know your project before they know which product to recommend. A manufacturer's sales team knows one product line. We know four — and how they work together in a single spec.",
  },
  {
    number: '02',
    heading: 'Your spec gets defended.',
    body: 'When substitutions happen in the field, we know whether the alternate product will actually perform. We protect the specification you wrote — through bid, construction, and closeout.',
  },
  {
    number: '03',
    heading: 'Problems solved before they become RFIs.',
    body: 'Twenty years of regional relationships means we know the contractors, the distributors, and the installers. A question that could become a costly field issue gets answered in the pre-construction meeting.',
  },
]

const manufacturerBadges = [
  { name: 'MBI', category: 'Acoustical Systems' },
  { name: 'RealAcoustix', category: 'Diffusion & Absorption' },
  { name: 'GRG Technologies', category: 'Decorative Components' },
  { name: 'Sound Concepts', category: 'Performance Panels' },
]

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-end pb-20 md:pb-28 overflow-hidden">
        <Image
          src="/images/projects/building-exterior.jpg"
          alt="Architectural building exterior — Capital Region, NY"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-graphite-950/90 via-graphite-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/70 via-transparent to-transparent" />

        <div className="relative container-site w-full">
          <div className="max-w-2xl">
            <AnimateIn delay={0.1}>
              <p className="font-mono-spec text-xs uppercase tracking-[0.22em] text-bronze-300 mb-6">
                Architectural Building Solutions
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <h1 className="font-display text-limestone-50 mb-6 leading-[1.05]">
                We Make You Look Good.
              </h1>
            </AnimateIn>

            <AnimateIn delay={0.32}>
              <p className="text-limestone-300 text-lg leading-relaxed mb-10 max-w-xl font-sans">
                Manufacturer&apos;s representative and technical consultant for acoustical and
                architectural building products — serving architects, designers, and contractors
                across the Northeast.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.44}>
              <div className="flex flex-wrap gap-4">
                <Button href="/contact" size="lg">
                  Start a Project
                </Button>
                <Button href="/products" variant="dark" size="lg">
                  Explore Products
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </AnimateIn>

            {/* Stats row */}
            <AnimateIn delay={0.56}>
              <div className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-limestone-100/20">
                {stats.map((s) => (
                  <div key={s.value}>
                    <p className="font-display text-2xl text-limestone-50 leading-none mb-1">
                      {s.value}
                    </p>
                    <p className="font-mono-spec text-[10px] uppercase tracking-[0.16em] text-limestone-400">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── MANUFACTURERS STRIP ──────────────────────────────────────── */}
      <section className="bg-limestone-200 border-y border-limestone-300">
        <div className="container-site py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
            <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-limestone-500 whitespace-nowrap flex-shrink-0">
              Products We Represent
            </p>
            <div className="w-px h-8 bg-limestone-300 hidden sm:block flex-shrink-0" />
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {manufacturerBadges.map((m) => (
                <div key={m.name} className="flex flex-col gap-0.5">
                  <span className="font-display text-base text-graphite-900 leading-none">
                    {m.name}
                  </span>
                  <span className="font-mono-spec text-[9px] uppercase tracking-[0.14em] text-limestone-500">
                    {m.category}
                  </span>
                </div>
              ))}
            </div>
            <div className="sm:ml-auto flex-shrink-0">
              <Link
                href="/products"
                className="font-sans text-xs text-bronze-500 hover:text-bronze-600 font-medium transition-colors flex items-center gap-1.5"
              >
                View all products
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <AnimateIn>
                <SectionLabel className="mb-4">What We Do</SectionLabel>
                <h2 className="font-display text-graphite-900 mb-6">
                  More than a product catalog.
                </h2>
                <p className="text-limestone-500 font-sans leading-relaxed mb-8">
                  We sit at the intersection of manufacturer and specification — as the technical
                  and commercial bridge that ensures the right product gets specified, priced, and
                  installed correctly.
                </p>
                <Button href="/services" variant="secondary">
                  How we work
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </AnimateIn>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                      </svg>
                    ),
                    title: 'Design Consultation',
                    body: 'We review your drawings and acoustical objectives before the spec is locked — so the right product is identified during design, not during shop drawing review.',
                    href: '/services',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
                      </svg>
                    ),
                    title: 'Value Engineering',
                    body: "When budgets shift, we find alternates that preserve acoustic and aesthetic intent — not just cheaper products that create problems in the field.",
                    href: '/services',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v4.875H8.25V6zM12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25z" />
                      </svg>
                    ),
                    title: 'Project Estimating',
                    body: 'Quantity takeoffs from your documents, priced against current manufacturer pricing — so you have a number you can actually present to an owner.',
                    href: '/services',
                  },
                  {
                    icon: (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.348 14.652a3.75 3.75 0 010-5.304m5.304 0a3.75 3.75 0 010 5.304m-7.425 2.121a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M5.106 18.894c-3.808-3.807-3.808-9.98 0-13.788m13.788 0c3.808 3.807 3.808 9.98 0 13.788M12 12h.008v.008H12V12z" />
                      </svg>
                    ),
                    title: 'Acoustical Consulting',
                    body: 'NRC targets, RT60 calculations, treatment strategy. We speak the language of the acoustician and translate it into buildable specifications.',
                    href: '/services',
                  },
                ].map((service, i) => (
                  <AnimateIn key={service.title} delay={i * 0.1}>
                    <Link
                      href={service.href}
                      className="group block p-6 bg-limestone-100 border border-limestone-300 rounded-lg hover:border-bronze-300 hover:shadow-card transition-all duration-300 h-full"
                    >
                      <div className="w-10 h-10 rounded-md bg-bronze-100 flex items-center justify-center text-bronze-500 mb-4 group-hover:bg-bronze-500 group-hover:text-limestone-50 transition-all duration-300">
                        {service.icon}
                      </div>
                      <h3 className="font-display text-lg text-graphite-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-limestone-500 font-sans leading-relaxed">
                        {service.body}
                      </p>
                    </Link>
                  </AnimateIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY A REP FIRM ───────────────────────────────────────────── */}
      <section className="section-pad bg-graphite-950">
        <div className="container-site">
          <div className="max-w-3xl mb-14">
            <AnimateIn>
              <SectionLabel light className="mb-4">Why a Rep Firm</SectionLabel>
              <h2 className="font-display text-limestone-50">
                Why call Downey before you call the manufacturer?
              </h2>
            </AnimateIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-limestone-200/10">
            {whyRepFirm.map((item, i) => (
              <AnimateIn key={item.number} delay={i * 0.15} className="bg-graphite-950">
                <div className="p-8 md:p-10 h-full">
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-bronze-500 mb-6">
                    {item.number}
                  </p>
                  <h3 className="font-display text-xl text-limestone-100 mb-4">
                    {item.heading}
                  </h3>
                  <p className="text-limestone-400 font-sans leading-relaxed text-sm">
                    {item.body}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.4} className="mt-12 flex justify-center">
            <Button href="/about" variant="dark" size="lg">
              About Tim &amp; Jason
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </AnimateIn>
        </div>
      </section>

      {/* ── PRODUCTS ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-100">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <AnimateIn>
              <SectionLabel className="mb-4">Product Lines</SectionLabel>
              <h2 className="font-display text-graphite-900 max-w-lg">
                Acoustical and decorative products, specced for your project.
              </h2>
            </AnimateIn>
            <AnimateIn>
              <Button href="/products" variant="secondary">
                All Products
              </Button>
            </AnimateIn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((product, i) => (
              <AnimateIn key={product.slug} delay={i * 0.1}>
                <Link
                  href={`/products/${product.slug}`}
                  className="group block bg-limestone-50 border border-limestone-300 rounded-lg overflow-hidden hover:border-bronze-300 hover:shadow-card-hover transition-all duration-300"
                >
                  {product.heroImage ? (
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={product.heroImage}
                        alt={`${product.name} — project example`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/60 to-transparent" />
                      <div className="absolute bottom-4 left-6">
                        <p className="font-mono-spec text-[9px] uppercase tracking-[0.2em] text-limestone-300">
                          {product.category === 'acoustical' ? 'Acoustical' : product.category === 'decorative' ? 'Decorative' : 'Acoustical + Decorative'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-52 flex items-center justify-center border-b border-limestone-300 bg-limestone-200">
                      <div className="text-center px-6">
                        <p className="font-display text-3xl text-limestone-400 mb-2">{product.name}</p>
                        <p className="font-mono-spec text-[9px] uppercase tracking-[0.16em] text-limestone-400">
                          {product.category === 'acoustical' ? 'Acoustical Systems' : 'Decorative Components'}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-display text-xl text-graphite-900">{product.name}</h3>
                      <svg className="w-5 h-5 text-limestone-400 group-hover:text-bronze-500 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <p className="text-sm font-medium text-limestone-500 font-sans mb-3">
                      {product.tagline}
                    </p>
                    <p className="text-sm text-limestone-500 font-sans leading-relaxed">
                      {product.shortDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.markets.slice(0, 3).map((m) => (
                        <span key={m} className="px-2.5 py-1 text-[11px] font-mono-spec uppercase tracking-wide bg-limestone-200 text-limestone-600 rounded-sm">
                          {marketLabel(m)}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARKETS ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <AnimateIn className="mb-12">
            <SectionLabel className="mb-4">Markets We Serve</SectionLabel>
            <h2 className="font-display text-graphite-900 max-w-xl">
              The right product for how the building actually gets used.
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-limestone-300">
            {markets.map((market, i) => (
              <AnimateIn key={market.slug} delay={i * 0.08}>
                <Link
                  href="/markets"
                  className="group bg-limestone-50 hover:bg-limestone-100 transition-colors duration-200 p-6 md:p-8 flex flex-col gap-3 h-full"
                >
                  <h3 className="font-display text-lg md:text-xl text-graphite-900 group-hover:text-bronze-600 transition-colors duration-200">
                    {market.shortName}
                  </h3>
                  <p className="text-xs text-limestone-500 font-sans leading-relaxed flex-1">
                    {market.description.split('.')[0]}.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {market.relevantProducts.slice(0, 2).map((p) => {
                      const prod = products.find((pr) => pr.slug === p)
                      return prod ? (
                        <span key={p} className="text-[10px] font-mono-spec uppercase tracking-wide text-bronze-500">
                          {prod.name}
                        </span>
                      ) : null
                    })}
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>

          <AnimateIn delay={0.4} className="mt-8 flex justify-center">
            <Button href="/markets" variant="secondary">
              Explore All Markets
            </Button>
          </AnimateIn>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-100">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <AnimateIn>
              <SectionLabel className="mb-4">Recent Work</SectionLabel>
              <h2 className="font-display text-graphite-900">
                Built environments that perform.
              </h2>
            </AnimateIn>
            <AnimateIn>
              <Button href="/projects" variant="secondary">
                All Projects
              </Button>
            </AnimateIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <AnimateIn key={project.slug} delay={i * 0.12}>
                <div className="group bg-limestone-50 border border-limestone-300 rounded-lg overflow-hidden hover:shadow-card-hover transition-all duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-2.5 py-1 bg-graphite-950/70 backdrop-blur-sm text-limestone-200 text-[10px] font-mono-spec uppercase tracking-[0.16em] rounded-sm">
                        {project.market}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base text-graphite-900 mb-1 leading-snug">
                      {project.name}
                    </h3>
                    <p className="font-mono-spec text-[11px] uppercase tracking-wide text-limestone-500 mb-3">
                      {project.location}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.products.map((p) => (
                        <span key={p} className="px-2 py-0.5 bg-limestone-200 text-[10px] font-mono-spec uppercase tracking-wide text-limestone-600 rounded-sm">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────────────────────────── */}
      <section className="section-pad bg-graphite-900">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateIn>
              <SectionLabel light className="mb-5">Start a Conversation</SectionLabel>
              <h2 className="font-display text-limestone-50 mb-6">
                Ready to spec your next project?
              </h2>
              <p className="text-limestone-400 font-sans leading-relaxed mb-8">
                Bring us a project at any stage — schematic, design development, or construction
                documents. We&apos;re most useful early, but there&apos;s no wrong time to call.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:Tim@downeysalesassociates.com"
                  className="flex flex-col gap-1 p-4 border border-limestone-100/20 rounded-lg hover:border-bronze-500/40 hover:bg-bronze-500/5 transition-all duration-200 group"
                >
                  <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-limestone-500">
                    Tim Downey
                  </span>
                  <span className="font-sans text-sm text-limestone-100 group-hover:text-bronze-300 transition-colors">
                    Tim@downeysalesassociates.com
                  </span>
                  <span className="font-sans text-xs text-limestone-500">
                    (518) 229-7594
                  </span>
                </a>
                <a
                  href="mailto:Jason@downeysalesassociates.com"
                  className="flex flex-col gap-1 p-4 border border-limestone-100/20 rounded-lg hover:border-bronze-500/40 hover:bg-bronze-500/5 transition-all duration-200 group"
                >
                  <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-limestone-500">
                    Jason Downey
                  </span>
                  <span className="font-sans text-sm text-limestone-100 group-hover:text-bronze-300 transition-colors">
                    Jason@downeysalesassociates.com
                  </span>
                  <span className="font-sans text-xs text-limestone-500">
                    (518) 542-4418
                  </span>
                </a>
              </div>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <div className="bg-limestone-50/5 border border-limestone-100/10 rounded-xl p-8">
                <h3 className="font-display text-xl text-limestone-100 mb-2">
                  Or send a project inquiry
                </h3>
                <p className="text-sm text-limestone-500 font-sans mb-6">
                  We respond within one business day.
                </p>
                <Button href="/contact" size="lg" className="w-full justify-center">
                  Open Project Form
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  )
}
