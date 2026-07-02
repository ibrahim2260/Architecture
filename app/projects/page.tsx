import Image from 'next/image'
import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Built environments across healthcare, education, corporate, and hospitality markets — acoustical and architectural building products specified by Downey Sales Associates.',
}

export default function ProjectsPage() {
  const real = projects.filter((p) => !p.isPlaceholder)
  const placeholder = projects.filter((p) => p.isPlaceholder)

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero-pad bg-limestone-100">
        <div className="container-site">
          <div className="max-w-3xl">
            <AnimateIn>
              <SectionLabel className="mb-5">Projects</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-6">
                Built environments that perform.
              </h1>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                Real project photography from spaces where Downey Sales Associates products were
                specified. These are the buildings architects build when they get the spec right.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── PROJECTS GRID ────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <div className="space-y-16">
            {real.map((project, i) => (
              <AnimateIn key={project.slug}>
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}>
                  {/* Photo */}
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                    <div className="relative rounded-xl overflow-hidden border border-limestone-300 shadow-card">
                      <Image
                        src={project.image}
                        alt={project.name}
                        width={900}
                        height={600}
                        className="w-full aspect-[3/2] object-cover"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="px-2.5 py-1 bg-graphite-950/80 backdrop-blur-sm text-limestone-200 text-[10px] font-mono-spec uppercase tracking-[0.16em] rounded-sm">
                          {project.market}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Detail */}
                  <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                    <p className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-limestone-500 mb-3">
                      {project.location}
                    </p>
                    <h2 className="font-display text-2xl text-graphite-900 mb-2">
                      {project.name}
                    </h2>
                    <p className="font-sans text-sm text-limestone-500 mb-5 italic">
                      {project.client}
                    </p>

                    <p className="text-limestone-500 font-sans text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {project.scope.length > 0 && (
                      <div className="mb-6">
                        <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                          Project Scope
                        </p>
                        <ul className="space-y-2">
                          {project.scope.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-limestone-500 font-sans">
                              <div className="w-1 h-1 rounded-full bg-bronze-400 mt-2 flex-shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mb-6">
                      <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                        Products
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.products.map((p) => (
                          <span
                            key={p}
                            className="px-3 py-1.5 text-[11px] font-mono-spec uppercase tracking-wide text-bronze-600 bg-bronze-100 border border-bronze-200 rounded-sm"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Button href="/contact" variant="secondary">
                      Discuss a similar project
                    </Button>
                  </div>
                </div>

                {i < real.length - 1 && (
                  <div className="pt-16 border-b border-limestone-300" />
                )}
              </AnimateIn>
            ))}
          </div>

          {/* Placeholder entries */}
          {placeholder.length > 0 && (
            <div className="mt-16 pt-16 border-t border-limestone-300">
              <AnimateIn>
                <div className="bg-limestone-100 border border-dashed border-limestone-400 rounded-xl p-10 text-center">
                  <div className="w-12 h-12 rounded-full bg-limestone-200 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-6 h-6 text-limestone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl text-graphite-900 mb-3">
                    More projects coming
                  </h3>
                  <p className="text-limestone-500 font-sans text-sm max-w-md mx-auto leading-relaxed mb-6">
                    This section will be updated with additional case studies as project photography
                    becomes available. If you&apos;ve worked with Tim and Jason, we&apos;d love to
                    document your project here.
                  </p>
                  <Button href="/contact" variant="secondary">
                    Tell us about a project
                  </Button>
                </div>
              </AnimateIn>
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-graphite-950">
        <div className="container-site flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <AnimateIn>
            <h2 className="font-display text-limestone-50 max-w-xl">
              Working on a project that belongs in this list?
            </h2>
            <p className="text-limestone-400 font-sans mt-3 max-w-lg leading-relaxed">
              Bring us your drawings at any stage. Early is better — but there&apos;s no wrong
              time to have a specification conversation.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.2} className="flex-shrink-0">
            <Button href="/contact" size="lg">
              Start a Project
            </Button>
          </AnimateIn>
        </div>
      </section>
    </>
  )
}
