import Link from 'next/link'
import { type ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'dark'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  className?: string
  external?: boolean
}

const variantStyles: Record<Variant, string> = {
  primary: [
    'bg-bronze-500 text-limestone-50 border border-bronze-500',
    'hover:bg-bronze-600 hover:border-bronze-600',
    'focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2',
    'shadow-[0_1px_2px_rgba(26,26,24,0.16),0_4px_12px_rgba(140,106,63,0.24)]',
    'hover:shadow-[0_2px_4px_rgba(26,26,24,0.2),0_8px_20px_rgba(140,106,63,0.32)]',
  ].join(' '),

  secondary: [
    'bg-transparent text-graphite-900 border border-limestone-300',
    'hover:border-graphite-200 hover:bg-limestone-200',
    'focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2',
  ].join(' '),

  ghost: [
    'bg-transparent text-graphite-100 border border-transparent',
    'hover:text-graphite-900 hover:bg-limestone-200',
    'focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2',
  ].join(' '),

  dark: [
    'bg-transparent text-limestone-100 border border-limestone-300/40',
    'hover:bg-limestone-100/10 hover:border-limestone-300/60',
    'focus-visible:ring-2 focus-visible:ring-bronze-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900',
  ].join(' '),
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  external = false,
}: ButtonProps) {
  const base = [
    'inline-flex items-center justify-center font-sans font-medium tracking-wide',
    'rounded-sm transition-all duration-200',
    'whitespace-nowrap cursor-pointer select-none',
    disabled ? 'opacity-50 pointer-events-none' : '',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ')

  if (href) {
    return (
      <Link
        href={href}
        className={base}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={base}
    >
      {children}
    </button>
  )
}
