import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { products } from '@/data/products'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Acoustical and architectural building products from MBI, RealAcoustix, GRG Technologies, and Sound Concepts — specified for your project by Downey Sales Associates.',
}

const acousticsConcepts = [
  {
    id: 'absorption',
    label: 'Absorption',
    description:
      'Sound energy is converted to heat as it passes through a porous material. High-NRC panels reduce reverberation and control overall noise levels.',
    technical: 'Measured by NRC (Noise Reduction Coefficient). 0.00 = total reflection, 1.00 = total absorption.',
    relevantProducts: ['MBI', 'RealAcoustix', 'Sound Concepts'],
  },
  {
    id: 'diffusion',
    label: 'Diffusion',
    description:
      'Sound energy is scattered in multiple directions, eliminating focused reflections and flutter echo while preserving acoustic energy in the space.',
    technical: "Scattering coefficient measures a surface's ability to diffuse sound. Diffusers preserve 'liveness' without excess reverberation.",
    relevantProducts: ['RealAcoustix'],
  },
  {
    id: 'isolation',
    label: 'Isolation / Transmission Loss',
    description:
      'Sound is blocked from passing through a partition. STC and CAC ratings describe how well a wall or ceiling system prevents sound transmission between spaces.',
    technical: 'STC (Sound Transmission Class) measures airborne sound. CAC (Ceiling Attenuation Class) measures sound through a ceiling plenum.',
    relevantProducts: ['MBI', 'Sound Concepts'],
  },
]

export default function ProductsPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero-pad bg-limestone-100">
        <div className="container-site">
          <div className="max-w-3xl">
            <AnimateIn>
              <SectionLabel className="mb-5">Product Lines</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-6">
                Four manufacturers. One specification conversation.
              </h1>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                We represent MBI, RealAcoustix, GRG Technologies, and Sound Concepts — covering
                acoustical ceiling and wall systems, diffusion and absorption products, decorative
                architectural components, and high-performance acoustical panels.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── PRODUCT CARDS ────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product, i) => (
              <AnimateIn key={product.slug} delay={i * 0.12}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl overflow-hidden hover:shadow-card-hover hover:border-bronze-300 transition-all duration-300 group h-full flex flex-col">
                  {product.heroImage ? (
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={product.heroImage}
                        alt={`${product.name} — example project`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-graphite-950/50 to-transparent" />
                      <div className="absolute bottom-4 left-6 flex items-center gap-3">
                        <span className="px-2.5 py-1 bg-limestone-50/90 backdrop-blur-sm text-graphite-900 text-[10px] font-mono-spec uppercase tracking-[0.16em] rounded-sm">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-64 bg-limestone-200 border-b border-limestone-300 flex items-center justify-center">
                      <div className="text-center">
                        <p className="font-display text-5xl text-limestone-300">{product.name}</p>
                        <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-limestone-400 mt-2">
                          {product.category}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="font-display text-2xl text-graphite-900 mb-1">
                          {product.name}
                        </h2>
                        <p className="text-sm text-limestone-500 font-sans">
                          {product.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-limestone-500 font-sans leading-relaxed mb-5">
                      {product.shortDescription}
                    </p>

                    <div className="mb-5">
                      <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                        Applications
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.applications.slice(0, 4).map((app) => (
                          <span
                            key={app}
                            className="px-2.5 py-1 text-[11px] font-sans text-limestone-600 bg-limestone-200 border border-limestone-300 rounded-sm"
                          >
                            {app}
                          </span>
                        ))}
                        {product.applications.length > 4 && (
                          <span className="px-2.5 py-1 text-[11px] font-sans text-limestone-500">
                            +{product.applications.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto flex items-center gap-3">
                      <Button href={`/products/${product.slug}`} className="flex-1 justify-center">
                        View Product Details
                      </Button>
                      <Button href="/contact" variant="secondary" size="md">
                        Request Spec
                      </Button>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACOUSTICS PRIMER ─────────────────────────────────────── */}
      <section className="section-pad bg-graphite-950">
        <div className="container-site">
          <AnimateIn className="mb-12">
            <SectionLabel light className="mb-4">Acoustics Explained</SectionLabel>
            <h2 className="font-display text-limestone-50 max-w-2xl">
              Three mechanisms. Every acoustical specification comes down to these.
            </h2>
            <p className="text-limestone-400 font-sans mt-4 max-w-xl leading-relaxed">
              Understanding which acoustic mechanism your project needs determines which products
              belong in the spec. Here&apos;s how to think about it.
            </p>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {acousticsConcepts.map((concept, i) => (
              <AnimateIn key={concept.id} delay={i * 0.15}>
                <div className="bg-limestone-100/5 border border-limestone-100/10 rounded-xl p-7 hover:border-bronze-500/30 transition-colors duration-300 h-full flex flex-col">
                  {/* Simple SVG illustration */}
                  <div className="h-28 mb-6 flex items-center justify-center">
                    {concept.id === 'absorption' && (
                      <svg viewBox="0 0 120 80" className="w-full h-full max-w-[140px]" aria-label="Sound absorption diagram">
                        {/* Sound source */}
                        {[0, 1, 2, 3].map((j) => (
                          <path
                            key={j}
                            d={`M ${20 + j * 20} 40 Q ${30 + j * 20} ${25 - j * 3} ${40 + j * 20} 40 Q ${30 + j * 20} ${55 + j * 3} ${20 + j * 20} 40`}
                            fill="none"
                            stroke={j === 0 ? '#8C6A3F' : '#D4CEC7'}
                            strokeWidth={j === 0 ? '2' : '1.5'}
                            strokeOpacity={1 - j * 0.2}
                          />
                        ))}
                        {/* Panel */}
                        <rect x="95" y="10" width="6" height="60" rx="2" fill="#4A4A47" />
                        {/* Dissipation marks */}
                        {[15, 25, 35, 45, 55].map((y, k) => (
                          <line key={k} x1="101" y1={y} x2="106" y2={y - 5} stroke="#8C6A3F" strokeWidth="1.5" strokeOpacity="0.6" />
                        ))}
                      </svg>
                    )}
                    {concept.id === 'diffusion' && (
                      <svg viewBox="0 0 120 80" className="w-full h-full max-w-[140px]" aria-label="Sound diffusion diagram">
                        {/* Incoming wave */}
                        <path d="M 10 40 L 55 40" stroke="#8C6A3F" strokeWidth="2" markerEnd="url(#arrow)" />
                        {/* Diffuser surface */}
                        <path d="M 60 10 Q 65 20 60 30 Q 55 40 60 50 Q 65 60 60 70" fill="none" stroke="#4A4A47" strokeWidth="3" />
                        {/* Scattered rays */}
                        {[[-30, -25], [-10, -30], [10, -20], [25, 5], [20, 25], [5, 35], [-15, 30], [-28, 15]].map(([dx, dy], k) => (
                          <line key={k} x1="60" y1="40" x2={60 + dx} y2={40 + dy} stroke="#D4CEC7" strokeWidth="1.2" strokeOpacity="0.7" />
                        ))}
                        <defs>
                          <marker id="arrow" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
                            <path d="M0,0 L6,3 L0,6 Z" fill="#8C6A3F" />
                          </marker>
                        </defs>
                      </svg>
                    )}
                    {concept.id === 'isolation' && (
                      <svg viewBox="0 0 120 80" className="w-full h-full max-w-[140px]" aria-label="Sound isolation diagram">
                        {/* Left side waves */}
                        {[0, 1, 2].map((j) => (
                          <ellipse key={j} cx="30" cy="40" rx={8 + j * 10} ry={8 + j * 8} fill="none" stroke="#8C6A3F" strokeWidth="1.5" strokeOpacity={1 - j * 0.3} />
                        ))}
                        {/* Barrier */}
                        <rect x="60" y="8" width="8" height="64" rx="1" fill="#4A4A47" />
                        {/* Small transmitted wave */}
                        <ellipse cx="90" cy="40" rx="5" ry="5" fill="none" stroke="#D4CEC7" strokeWidth="1" strokeOpacity="0.5" />
                        {/* Block symbol */}
                        <line x1="58" y1="35" x2="55" y2="40" stroke="#B5AFA8" strokeWidth="1.5" />
                        <line x1="58" y1="45" x2="55" y2="40" stroke="#B5AFA8" strokeWidth="1.5" />
                      </svg>
                    )}
                  </div>

                  <h3 className="font-display text-xl text-limestone-100 mb-3">
                    {concept.label}
                  </h3>
                  <p className="text-sm text-limestone-400 font-sans leading-relaxed mb-4 flex-1">
                    {concept.description}
                  </p>
                  <div className="border-t border-limestone-100/10 pt-4 mt-auto">
                    <p className="text-[11px] font-mono-spec text-limestone-600 leading-relaxed">
                      {concept.technical}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {concept.relevantProducts.map((p) => (
                        <span key={p} className="px-2 py-0.5 bg-bronze-700/30 text-bronze-300 text-[10px] font-mono-spec uppercase tracking-wide rounded-sm">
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

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-pad-sm bg-limestone-200">
        <div className="container-site flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <AnimateIn>
            <h3 className="font-display text-xl text-graphite-900 max-w-md">
              Not sure which product fits your project? That&apos;s what we&apos;re here for.
            </h3>
          </AnimateIn>
          <AnimateIn delay={0.15} className="flex-shrink-0">
            <Button href="/contact" size="lg">
              Talk to Tim or Jason
            </Button>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
