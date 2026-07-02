'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface AnimateInProps {
  children: React.ReactNode
  delay?: number
  duration?: number
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  distance?: number
  once?: boolean
}

export function AnimateIn({
  children,
  delay = 0,
  duration = 0.7,
  className,
  direction = 'up',
  distance = 24,
  once = true,
}: AnimateInProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '-80px 0px' })

  const yOffset =
    direction === 'up' ? distance : direction === 'down' ? -distance : 0
  const xOffset =
    direction === 'left' ? distance : direction === 'right' ? -distance : 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: yOffset, x: xOffset }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface StaggerProps {
  children: React.ReactNode[]
  className?: string
  childClassName?: string
  delay?: number
  stagger?: number
}

export function StaggerIn({
  children,
  className,
  childClassName,
  delay = 0,
  stagger = 0.1,
}: StaggerProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })

  return (
    <div ref={ref} className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{
            duration: 0.6,
            delay: delay + i * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={childClassName}
        >
          {child}
        </motion.div>
      ))}
    </div>
  )
}
