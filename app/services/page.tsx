import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { services } from '@/data/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Design consultation, value engineering, project estimating, and acoustical consulting — the services that make a specification work in the field.',
}

export default function ServicesPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero-pad bg-limestone-100">
        <div className="container-site">
          <div className="max-w-3xl">
            <AnimateIn>
              <SectionLabel className="mb-5">Services</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-6">
                Specification support from first sketch to final punch list.
              </h1>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                We&apos;re not a product showroom with a phone number. Our value is the work
                we do before and after the product ships — consultation, specification, estimating,
                and field support that protects the architect&apos;s intent through construction.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site space-y-24">
          {services.map((service, i) => (
            <AnimateIn key={service.id} delay={0.05}>
              <div
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 ${
                  i % 2 === 1 ? 'lg:[direction:rtl]' : ''
                }`}
              >
                {/* Main content */}
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-bronze-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="w-8 h-px bg-limestone-300" />
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.2em] text-limestone-500">
                      Service
                    </span>
                  </div>

                  <h2 className="font-display text-3xl text-graphite-900 mb-2">
                    {service.name}
                  </h2>
                  <p className="font-display text-lg text-bronze-500 italic mb-6">
                    {service.tagline}
                  </p>

                  <p className="text-limestone-500 font-sans leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Process steps */}
                  <div className="mb-8">
                    <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-5">
                      How it works
                    </p>
                    <div className="space-y-4">
                      {service.process.map((step, j) => (
                        <div key={step.step} className="flex gap-5">
                          <div className="flex flex-col items-center gap-1 flex-shrink-0">
                            <div className="w-7 h-7 rounded-full bg-limestone-200 border border-limestone-300 flex items-center justify-center">
                              <span className="font-mono-spec text-[10px] text-limestone-600">
                                {step.step}
                              </span>
                            </div>
                            {j < service.process.length - 1 && (
                              <div className="w-px flex-1 bg-limestone-300 min-h-[20px]" aria-hidden="true" />
                            )}
                          </div>
                          <div className="pb-4">
                            <p className="font-display text-base text-graphite-900 mb-1">{step.label}</p>
                            <p className="text-sm text-limestone-500 font-sans leading-relaxed">{step.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                      When to engage
                    </p>
                    <p className="text-sm text-limestone-500 font-sans leading-relaxed italic border-l-2 border-bronze-400 pl-4">
                      {service.whenToEngage}
                    </p>
                  </div>
                </div>

                {/* Outcomes sidebar */}
                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-7 sticky top-24">
                    <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-5">
                      What you get
                    </p>
                    <ul className="space-y-4">
                      {service.outcomes.map((outcome, k) => (
                        <li key={k} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-sm bg-bronze-100 border border-bronze-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-bronze-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <p className="text-sm text-limestone-500 font-sans leading-relaxed">
                            {outcome}
                          </p>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 pt-6 border-t border-limestone-300">
                      <Button href="/contact" className="w-full justify-center">
                        Start with {service.name}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {i < services.length - 1 && (
                <div className="pt-24 border-b border-limestone-300" />
              )}
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* ── HOW IT ALL CONNECTS ──────────────────────────────────── */}
      <section className="section-pad bg-graphite-950">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimateIn>
              <SectionLabel light className="mb-5">The Full Picture</SectionLabel>
              <h2 className="font-display text-limestone-50 mb-6">
                The right rep firm stays in the loop from first sketch to punch list.
              </h2>
              <p className="text-limestone-400 font-sans leading-relaxed mb-6">
                Most product questions happen at two points in a project: before the spec is written
                (when you need to know what to specify and what it&apos;ll cost), and during
                construction (when something deviates from the spec and you need to know if the
                alternate is acceptable).
              </p>
              <p className="text-limestone-400 font-sans leading-relaxed">
                We&apos;re available at both points — and every point in between. The relationship
                starts with a design consultation and doesn&apos;t end until the owner signs off
                on the installation.
              </p>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <div className="space-y-3">
                {[
                  { phase: 'Schematic Design', role: 'Product direction, budget-order-of-magnitude, acoustical targets' },
                  { phase: 'Design Development', role: 'Product selection, spec language, value engineering options' },
                  { phase: 'Construction Documents', role: 'Final spec, project estimating, submittal preparation' },
                  { phase: 'Bid & Procurement', role: 'Bid support, alternate evaluation, pricing confirmation' },
                  { phase: 'Construction', role: 'Submittal review, RFI responses, substitution evaluation' },
                  { phase: 'Closeout', role: 'Punch list support, O&M documentation, product performance review' },
                ].map((item, i) => (
                  <div key={item.phase} className="flex gap-5 group">
                    <div className="flex flex-col items-center gap-1 flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-bronze-500 mt-1.5 flex-shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true" />
                      {i < 5 && <div className="w-px flex-1 bg-limestone-100/10 min-h-[16px]" aria-hidden="true" />}
                    </div>
                    <div className="pb-3">
                      <p className="font-display text-sm text-limestone-100 mb-0.5">{item.phase}</p>
                      <p className="text-xs text-limestone-500 font-sans">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-pad-sm bg-limestone-200">
        <div className="container-site flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <AnimateIn>
            <p className="font-display text-xl text-graphite-900 max-w-lg">
              Tell us where you are in your project. We&apos;ll tell you how we can help.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.15} className="flex-shrink-0">
            <Button href="/contact" size="lg">
              Start a Conversation
            </Button>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
