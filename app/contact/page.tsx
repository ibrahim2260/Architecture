import type { Metadata } from 'next'
import { AnimateIn } from '@/components/AnimateIn'
import { SectionLabel } from '@/components/SectionLabel'
import { ContactForm } from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Start a conversation about your project with Tim and Jason Downey — manufacturer's representative for acoustical and architectural building products in the Northeast.",
}

export default function ContactPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="hero-pad bg-limestone-100">
        <div className="container-site">
          <div className="max-w-2xl">
            <AnimateIn>
              <SectionLabel className="mb-5">Contact</SectionLabel>
              <h1 className="font-display text-graphite-900 mb-6">
                Ready to talk about your project?
              </h1>
              <p className="text-limestone-500 font-sans text-lg leading-relaxed">
                Bring us a project at any stage — schematic design, construction documents, or
                anywhere in between. We&apos;re most useful early, but there&apos;s never a
                wrong time to have a specification conversation.
              </p>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ─────────────────────────────────────────── */}
      <section className="section-pad bg-limestone-50">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            {/* Form */}
            <div className="lg:col-span-7">
              <AnimateIn>
                <h2 className="font-display text-2xl text-graphite-900 mb-2">
                  Send a project inquiry
                </h2>
                <p className="text-limestone-500 font-sans text-sm mb-8">
                  We respond within one business day. Fields marked with{' '}
                  <span className="text-bronze-500">*</span> are required.
                </p>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-7">
                  <ContactForm />
                </div>
              </AnimateIn>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5 space-y-6">

              {/* Tim */}
              <AnimateIn delay={0.1}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-10 h-10 rounded-full bg-graphite-900 flex items-center justify-center flex-shrink-0">
                      <span className="font-display text-sm text-limestone-50">T</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-graphite-900">Tim Downey</h3>
                      <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-bronze-500 mt-0.5">
                        Principal
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <a
                      href="tel:+15182297594"
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-md bg-limestone-200 flex items-center justify-center flex-shrink-0 group-hover:bg-bronze-100 transition-colors">
                        <svg className="w-4 h-4 text-limestone-500 group-hover:text-bronze-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono-spec uppercase tracking-wide text-limestone-400">Phone</p>
                        <p className="text-sm font-sans text-graphite-900 group-hover:text-bronze-600 transition-colors">(518) 229-7594</p>
                      </div>
                    </a>
                    <a
                      href="mailto:Tim@downeysalesassociates.com"
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-md bg-limestone-200 flex items-center justify-center flex-shrink-0 group-hover:bg-bronze-100 transition-colors">
                        <svg className="w-4 h-4 text-limestone-500 group-hover:text-bronze-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono-spec uppercase tracking-wide text-limestone-400">Email</p>
                        <p className="text-sm font-sans text-graphite-900 group-hover:text-bronze-600 transition-colors break-all">Tim@downeysalesassociates.com</p>
                      </div>
                    </a>
                  </div>
                </div>
              </AnimateIn>

              {/* Jason */}
              <AnimateIn delay={0.15}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-10 h-10 rounded-full bg-bronze-600 flex items-center justify-center flex-shrink-0">
                      <span className="font-display text-sm text-limestone-50">J</span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-graphite-900">Jason Downey</h3>
                      <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-bronze-500 mt-0.5">
                        Principal
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <a
                      href="tel:+15185424418"
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-md bg-limestone-200 flex items-center justify-center flex-shrink-0 group-hover:bg-bronze-100 transition-colors">
                        <svg className="w-4 h-4 text-limestone-500 group-hover:text-bronze-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono-spec uppercase tracking-wide text-limestone-400">Phone</p>
                        <p className="text-sm font-sans text-graphite-900 group-hover:text-bronze-600 transition-colors">(518) 542-4418</p>
                      </div>
                    </a>
                    <a
                      href="mailto:Jason@downeysalesassociates.com"
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-md bg-limestone-200 flex items-center justify-center flex-shrink-0 group-hover:bg-bronze-100 transition-colors">
                        <svg className="w-4 h-4 text-limestone-500 group-hover:text-bronze-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono-spec uppercase tracking-wide text-limestone-400">Email</p>
                        <p className="text-sm font-sans text-graphite-900 group-hover:text-bronze-600 transition-colors break-all">Jason@downeysalesassociates.com</p>
                      </div>
                    </a>
                  </div>
                </div>
              </AnimateIn>

              {/* Response time / expectation note */}
              <AnimateIn delay={0.2}>
                <div className="bg-bronze-100 border border-bronze-200 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-bronze-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-display text-sm text-graphite-900 mb-1">Response within one business day</p>
                      <p className="text-xs text-limestone-600 font-sans leading-relaxed">
                        For time-sensitive project questions, call directly. Tim and Jason both
                        pick up.
                      </p>
                    </div>
                  </div>
                </div>
              </AnimateIn>

              {/* Service territory */}
              <AnimateIn delay={0.25}>
                <div className="bg-limestone-100 border border-limestone-300 rounded-xl p-6">
                  <p className="text-[10px] font-mono-spec uppercase tracking-[0.18em] text-limestone-400 mb-3">
                    Service Territory
                  </p>
                  <p className="font-display text-base text-graphite-900 mb-1.5">
                    Capital Region, NY &amp; Northeast
                  </p>
                  <p className="text-xs text-limestone-500 font-sans leading-relaxed">
                    Based in the 518 area code, serving architects and contractors throughout
                    New York and the broader Northeast.
                  </p>
                </div>
              </AnimateIn>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
