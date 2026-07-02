'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { products } from '@/data/products'

const navLinks = [
  { href: '/products', label: 'Products', hasDropdown: true },
  { href: '/markets', label: 'Markets' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const transparent = isHome && !scrolled && !mobileOpen

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          transparent
            ? 'bg-transparent'
            : 'bg-limestone-100/95 backdrop-blur-md border-b border-limestone-300 shadow-nav',
        ].join(' ')}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2 rounded-sm"
              aria-label="Downey Sales Associates — Home"
            >
              <div className="relative h-9 w-auto">
                <Image
                  src="/images/dsa-logo.avif"
                  alt="Downey Sales Associates"
                  height={36}
                  width={160}
                  className="h-9 w-auto object-contain"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map((link) =>
                link.hasDropdown ? (
                  <div key={link.href} className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setDropdownOpen((v) => !v)}
                      onKeyDown={(e) => e.key === 'Escape' && setDropdownOpen(false)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      className={[
                        'flex items-center gap-1 px-4 py-2 text-sm font-medium font-sans transition-colors duration-200 rounded-sm',
                        transparent
                          ? 'text-limestone-50 hover:text-white'
                          : 'text-graphite-100 hover:text-graphite-900',
                        pathname.startsWith(link.href) && !transparent
                          ? 'text-graphite-900'
                          : '',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2',
                      ].join(' ')}
                    >
                      {link.label}
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {dropdownOpen && (
                      <div
                        className="absolute top-full left-0 mt-1 w-72 bg-limestone-50 border border-limestone-300 rounded-lg shadow-card-hover overflow-hidden"
                        role="menu"
                      >
                        <div className="p-1">
                          {products.map((product) => (
                            <Link
                              key={product.slug}
                              href={`/products/${product.slug}`}
                              role="menuitem"
                              className="flex flex-col gap-0.5 px-4 py-3 rounded-md hover:bg-limestone-100 transition-colors duration-150 focus-visible:outline-none focus-visible:bg-limestone-100"
                            >
                              <span className="text-sm font-medium text-graphite-900 font-sans">
                                {product.name}
                              </span>
                              <span className="text-xs text-limestone-500 leading-snug">
                                {product.tagline}
                              </span>
                            </Link>
                          ))}
                          <div className="border-t border-limestone-300 mt-1 pt-1">
                            <Link
                              href="/products"
                              role="menuitem"
                              className="flex items-center gap-2 px-4 py-2.5 rounded-md hover:bg-limestone-100 transition-colors duration-150 focus-visible:outline-none focus-visible:bg-limestone-100"
                            >
                              <span className="text-sm font-medium text-bronze-500 font-sans">
                                All Products
                              </span>
                              <svg className="w-3.5 h-3.5 text-bronze-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={[
                      'px-4 py-2 text-sm font-medium font-sans transition-colors duration-200 rounded-sm',
                      transparent
                        ? 'text-limestone-50 hover:text-white'
                        : 'text-graphite-100 hover:text-graphite-900',
                      pathname.startsWith(link.href) && !transparent
                        ? 'text-graphite-900'
                        : '',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2',
                    ].join(' ')}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className={[
                  'px-5 py-2.5 text-sm font-medium font-sans rounded-sm transition-all duration-200',
                  transparent
                    ? 'bg-bronze-500 text-limestone-50 hover:bg-bronze-400 shadow-btn'
                    : 'bg-bronze-500 text-limestone-50 hover:bg-bronze-600 shadow-btn',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2',
                ].join(' ')}
              >
                Start a Project
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={[
                'lg:hidden p-2 rounded-sm transition-colors duration-200',
                transparent ? 'text-limestone-50' : 'text-graphite-900',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2',
              ].join(' ')}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2.5' : ''}`}
                />
                <span
                  className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
                />
                <span
                  className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={[
          'fixed inset-0 z-40 lg:hidden transition-all duration-300',
          mobileOpen ? 'visible' : 'invisible',
        ].join(' ')}
      >
        <div
          className={[
            'absolute inset-0 bg-graphite-950/60 backdrop-blur-sm transition-opacity duration-300',
            mobileOpen ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <nav
          className={[
            'absolute right-0 top-0 bottom-0 w-80 max-w-full bg-limestone-50 shadow-card-hover',
            'flex flex-col transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : 'translate-x-full',
          ].join(' ')}
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between px-6 h-16 border-b border-limestone-300">
            <span className="text-sm font-medium text-graphite-100 font-sans">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 text-graphite-100 hover:text-graphite-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 rounded-sm"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-6">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={[
                      'block px-4 py-3 text-base font-medium font-sans rounded-md transition-colors duration-150',
                      pathname.startsWith(link.href)
                        ? 'text-graphite-900 bg-limestone-100'
                        : 'text-graphite-100 hover:text-graphite-900 hover:bg-limestone-100',
                    ].join(' ')}
                  >
                    {link.label}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 mt-1 flex flex-col gap-1">
                      {products.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          className="px-4 py-2 text-sm text-limestone-500 hover:text-graphite-900 font-sans transition-colors duration-150 rounded-md hover:bg-limestone-100"
                        >
                          {product.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="px-6 pb-8 pt-4 border-t border-limestone-300">
            <Link
              href="/contact"
              className="w-full flex items-center justify-center px-6 py-3.5 bg-bronze-500 text-limestone-50 text-sm font-medium font-sans rounded-sm hover:bg-bronze-600 transition-colors duration-200 shadow-btn"
            >
              Start a Project
            </Link>
            <div className="mt-6 flex flex-col gap-1.5 text-sm text-limestone-500 font-sans">
              <a href="tel:+15182297594" className="flex items-center gap-2 hover:text-graphite-900 transition-colors">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Tim — (518) 229-7594
              </a>
              <a href="tel:+15185424418" className="flex items-center gap-2 hover:text-graphite-900 transition-colors">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Jason — (518) 542-4418
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}
