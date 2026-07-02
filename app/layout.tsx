import type { Metadata } from 'next'
import { Fraunces, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://downeysalesassociates.com'),
  title: {
    default: 'Downey Sales Associates — Architectural Building Solutions',
    template: '%s | Downey Sales Associates',
  },
  description:
    "Manufacturer's representative and technical consultant for acoustical and architectural building products. Serving architects, designers, and contractors across New York's Capital Region and the Northeast.",
  keywords: [
    'acoustical products',
    'manufacturer representative',
    'architectural building products',
    'GRG columns',
    'acoustic panels',
    'MBI',
    'RealAcoustix',
    'GRG Technologies',
    'Sound Concepts',
    'Capital Region',
    'New York',
    'specification consultant',
  ],
  authors: [{ name: 'Downey Sales Associates' }],
  creator: 'Downey Sales Associates',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://downeysalesassociates.com',
    siteName: 'Downey Sales Associates',
    title: 'Downey Sales Associates — Architectural Building Solutions',
    description:
      "Manufacturer's representative and technical consultant for acoustical and architectural building products in the Northeast.",
    images: [
      {
        url: '/images/projects/building-exterior.jpg',
        width: 1200,
        height: 630,
        alt: 'Downey Sales Associates — Architectural Building Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Downey Sales Associates',
    description: 'Acoustical and architectural building solutions for the Northeast.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://downeysalesassociates.com/#organization',
      name: 'Downey Sales Associates',
      url: 'https://downeysalesassociates.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://downeysalesassociates.com/images/dsa-logo.avif',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+1-518-229-7594',
          contactType: 'sales',
          name: 'Tim Downey',
          email: 'Tim@downeysalesassociates.com',
          areaServed: ['NY', 'VT', 'MA', 'CT', 'NJ', 'PA'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+1-518-542-4418',
          contactType: 'sales',
          name: 'Jason Downey',
          email: 'Jason@downeysalesassociates.com',
          areaServed: ['NY', 'VT', 'MA', 'CT', 'NJ', 'PA'],
        },
      ],
      sameAs: [],
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://downeysalesassociates.com/#localbusiness',
      name: 'Downey Sales Associates',
      description:
        "Manufacturer's representative and technical consultant for acoustical and architectural building products, serving architects, designers, and contractors across New York's Capital Region and the Northeast.",
      url: 'https://downeysalesassociates.com',
      telephone: '+1-518-229-7594',
      email: 'Tim@downeysalesassociates.com',
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'NY',
        addressCountry: 'US',
      },
      areaServed: {
        '@type': 'GeoCircle',
        description: "New York's Capital Region and the Northeast United States",
      },
      knowsAbout: [
        'Acoustical ceiling systems',
        'Acoustic wall panels',
        'GRG architectural components',
        'GFRC building products',
        'Manufacturer representation',
        'Architectural specification consulting',
        'Value engineering',
        'Acoustical consulting',
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${jetbrains.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
