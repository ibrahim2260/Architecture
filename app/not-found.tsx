import Link from 'next/link'
import { Button } from '@/components/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-limestone-100">
      <div className="container-site py-32 text-center">
        <p className="font-mono-spec text-[10px] uppercase tracking-[0.22em] text-bronze-500 mb-6">
          404 — Page Not Found
        </p>
        <h1 className="font-display text-4xl md:text-5xl text-graphite-900 mb-5 max-w-lg mx-auto">
          This page isn&apos;t here anymore.
        </h1>
        <p className="text-limestone-500 font-sans text-lg leading-relaxed mb-10 max-w-md mx-auto">
          The page you&apos;re looking for may have moved or never existed. Try one of the links
          below, or head back home.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/" size="lg">
            Go Home
          </Button>
          <Button href="/products" variant="secondary" size="lg">
            View Products
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  )
}
