import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { products, getProduct } from '@/data/products'
import { marketLabel } from '@/data/markets'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  return {
    title: product.name,
    description: product.shortDescription,
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const otherProducts = products.filter((p) => p.slug !== product.slug)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-limestone-100">
        {product.heroImage && (
          <>
            <Image
              src={product.heroImage}
              alt={`${product.name} — project example`}
              fill
              className="object-cover opacity-15"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-limestone-100 via-limestone-100/90 to-limestone-100/50" />
          </>
        )}
        <div className="relative container-site">
          <AnimateIn>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-mono-spec uppercase tracking-[0.18em] text-limestone-500 hover:text-graphite-900 transition-colors mb-6"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              All Products
            </Link>
          </AnimateIn>
          <div className="max-w-3xl">
            <AnimateIn delay={0.1}>
              <SectionLabel className="mb-4">{product.category === 'acoustical' ? 'Acoustical Product' : product.category === 'decorative' ? 'Decorative Component' : 'Acoustical + Decorative'}</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-3">{product.name}</h1>
              <p className="font-display text-xl text-bronze-500 mb-6 italic">{product.tagline}</p>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                {product.shortDescription}
              </p>
            </AnimateIn>

            <AnimateIn delay={0.25} className="flex flex-wrap gap-4 mt-8">
              <Button href="/contact" size="lg">
                Request a Spec
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Talk to Tim or Jason
              </Button>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── FULL DESCRIPTION ─────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <AnimateIn>
                <h2 className="font-display text-2xl text-graphite-900 mb-6">
                  About {product.name}
                </h2>
                <p className="text-limestone-500 font-sans leading-relaxed">
                  {product.fullDescription}
                </p>
              </AnimateIn>

              {product.heroImage && (
                <AnimateIn delay={0.15} className="mt-10 rounded-lg overflow-hidden border border-limestone-300">
                  <Image
                    src={product.heroImage}
                    alt={`${product.name} — installed example`}
                    width={800}
                    height={450}
                    className="w-full h-72 object-cover"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </AnimateIn>
              )}

              {/* Product Items */}
              <AnimateIn delay={0.2} className="mt-12">
                <h3 className="font-display text-xl text-graphite-900 mb-6">What we offer</h3>
                <div className="space-y-6">
                  {product.products.map((item, i) => (
                    <div key={item.name} className="border-l-2 border-limestone-300 pl-5 hover:border-bronze-400 transition-colors duration-200">
                      <h4 className="font-display text-lg text-graphite-900 mb-2">{item.name}</h4>
                      <p className="text-sm text-limestone-500 font-sans leading-relaxed mb-3">
                        {item.description}
                      </p>
                      {item.specs && (
                        <ul className="flex flex-wrap gap-2">
                          {item.specs.map((spec) => (
                            <li key={spec} className="px-2.5 py-1 text-[11px] font-mono-spec text-limestone-600 bg-limestone-200 border border-limestone-300 rounded-sm">
                              {spec}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </AnimateIn>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Applications */}
              <AnimateIn delay={0.1}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6">
                  <h3 className="font-display text-lg text-graphite-900 mb-4">Applications</h3>
                  <ul className="space-y-2.5">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2.5 text-sm text-limestone-500 font-sans">
                        <div className="w-1 h-1 rounded-full bg-bronze-400 mt-2 flex-shrink-0" />
                        {app}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateIn>

              {/* Markets */}
              <AnimateIn delay={0.15}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6">
                  <h3 className="font-display text-lg text-graphite-900 mb-4">Markets Served</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.markets.map((m) => (
                      <Link
                        key={m}
                        href="/markets"
                        className="px-3 py-1.5 text-[11px] font-mono-spec uppercase tracking-wide text-limestone-600 bg-limestone-200 border border-limestone-300 rounded-sm hover:border-bronze-300 hover:text-bronze-600 transition-colors"
                      >
                        {marketLabel(m)}
                      </Link>
                    ))}
                  </div>
                </div>
              </AnimateIn>

              {/* Spec sheet placeholder */}
              <AnimateIn delay={0.2}>
                <div className="bg-bronze-100 border border-bronze-200 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-bronze-500 rounded-md flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-limestone-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-sm text-graphite-900">Spec Sheet</p>
                      <p className="text-[11px] text-bronze-600 font-sans">[ Download slot — file pending ]</p>
                    </div>
                  </div>
                  <Button href="/contact" variant="secondary" size="sm" className="w-full justify-center border-bronze-300 text-bronze-700 hover:bg-bronze-200">
                    Request Spec Documents
                  </Button>
                </div>
              </AnimateIn>

              {/* Spec callout */}
              <AnimateIn delay={0.25}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6">
                  <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                    Specification Note
                  </p>
                  <p className="text-sm text-limestone-500 font-sans leading-relaxed italic">
                    &ldquo;{product.specCallout}&rdquo;
                  </p>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── OTHER PRODUCTS ───────────────────────────────────────── */}
      <section className="section-pad-sm bg-limestone-200">
        <div className="container-site">
          <AnimateIn className="mb-8">
            <h3 className="font-display text-xl text-graphite-900">Other products we represent</h3>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {otherProducts.map((p, i) => (
              <AnimateIn key={p.slug} delay={i * 0.1}>
                <Link
                  href={`/products/${p.slug}`}
                  className="group bg-limestone-50 border border-limestone-300 rounded-lg p-5 hover:border-bronze-300 hover:shadow-card transition-all duration-200 flex flex-col gap-2"
                >
                  <h4 className="font-display text-lg text-graphite-900 group-hover:text-bronze-600 transition-colors">
                    {p.name}
                  </h4>
                  <p className="text-xs text-limestone-500 font-sans">{p.tagline}</p>
                  <p className="text-xs text-bronze-500 font-sans mt-auto flex items-center gap-1 group-hover:gap-2 transition-all">
                    View details
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </p>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-pad-sm bg-graphite-950">
        <div className="container-site flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <AnimateIn>
            <p className="font-display text-2xl text-limestone-50">
              Ready to spec {product.name} into your project?
            </p>
            <p className="text-limestone-400 font-sans text-sm mt-2">
              Tim and Jason respond within one business day.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.15} className="flex gap-3 flex-shrink-0">
            <Button href="/contact" size="lg">
              Request a Spec
            </Button>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
