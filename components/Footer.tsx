import Link from 'next/link'
import Image from 'next/image'
import { products } from '@/data/products'

const services = [
  { label: 'Design Consultation', href: '/services' },
  { label: 'Value Engineering', href: '/services' },
  { label: 'Project Estimating', href: '/services' },
  { label: 'Acoustical Consulting', href: '/services' },
]

const markets = [
  { label: 'Healthcare', href: '/markets' },
  { label: 'Education', href: '/markets' },
  { label: 'Corporate & Office', href: '/markets' },
  { label: 'Hospitality', href: '/markets' },
  { label: 'Performing Arts & Worship', href: '/markets' },
  { label: 'Government', href: '/markets' },
]

export function Footer() {
  return (
    <footer className="bg-graphite-950 text-limestone-300">
      {/* Main footer */}
      <div className="container-site pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" aria-label="Downey Sales Associates — Home" className="block mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 rounded-sm">
              <Image
                src="/images/dsa-logo.avif"
                alt="Downey Sales Associates"
                height={32}
                width={140}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-limestone-500 mb-6 font-sans">
              Manufacturer&apos;s representative and technical consultant for acoustical and architectural building products. Capital Region, NY &amp; Northeast.
            </p>
            <p className="text-xs font-mono-spec text-limestone-600 uppercase tracking-[0.16em]">
              "We Make You Look Good."
            </p>
          </div>

          {/* Products column */}
          <div>
            <h3 className="text-xs font-mono-spec uppercase tracking-[0.18em] text-limestone-500 mb-5">
              Product Lines
            </h3>
            <ul className="flex flex-col gap-2.5">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/products"
                  className="text-sm text-bronze-400 hover:text-bronze-300 transition-colors duration-200 font-sans"
                >
                  All Products →
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Markets column */}
          <div>
            <h3 className="text-xs font-mono-spec uppercase tracking-[0.18em] text-limestone-500 mb-5">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5 mb-8">
              {services.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-xs font-mono-spec uppercase tracking-[0.18em] text-limestone-500 mb-5">
              Markets
            </h3>
            <ul className="flex flex-col gap-2.5">
              {markets.slice(0, 3).map((m) => (
                <li key={m.label}>
                  <Link
                    href={m.href}
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    {m.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/markets"
                  className="text-sm text-bronze-400 hover:text-bronze-300 transition-colors duration-200 font-sans"
                >
                  All Markets →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="text-xs font-mono-spec uppercase tracking-[0.18em] text-limestone-500 mb-5">
              Contact
            </h3>
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-sm font-medium text-limestone-200 mb-1 font-sans">Tim Downey</p>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+15182297594"
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    (518) 229-7594
                  </a>
                  <a
                    href="mailto:Tim@downeysalesassociates.com"
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    Tim@downeysalesassociates.com
                  </a>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-limestone-200 mb-1 font-sans">Jason Downey</p>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+15185424418"
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    (518) 542-4418
                  </a>
                  <a
                    href="mailto:Jason@downeysalesassociates.com"
                    className="text-sm text-limestone-400 hover:text-limestone-100 transition-colors duration-200 font-sans"
                  >
                    Jason@downeysalesassociates.com
                  </a>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-bronze-500 text-limestone-50 text-sm font-medium font-sans rounded-sm hover:bg-bronze-600 transition-colors duration-200 w-fit"
              >
                Start a Project
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-graphite-200/20">
        <div className="container-site py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs text-limestone-600 font-sans">
              © {new Date().getFullYear()} Downey Sales Associates. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/about"
                className="text-xs text-limestone-600 hover:text-limestone-400 transition-colors duration-200 font-sans"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-xs text-limestone-600 hover:text-limestone-400 transition-colors duration-200 font-sans"
              >
                Contact
              </Link>
              <span className="text-xs text-limestone-600 font-sans">
                Capital Region, NY &amp; Northeast
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
