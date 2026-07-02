interface SectionLabelProps {
  children: React.ReactNode
  light?: boolean
  className?: string
}

export function SectionLabel({ children, light = false, className = '' }: SectionLabelProps) {
  return (
    <p
      className={[
        'font-mono-spec text-xs uppercase tracking-[0.18em] font-medium',
        light ? 'text-limestone-400' : 'text-bronze-500',
        className,
      ].join(' ')}
    >
      {children}
    </p>
  )
}
