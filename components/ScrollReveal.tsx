"use client"
import { motion, useInView } from 'framer-motion'
import { useRef, ReactNode } from 'react'

const MDiv: any = motion.div

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}

export default function ScrollReveal({ children, className = '', delay = 0, direction = 'up' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as any, { once: true, margin: '-80px' })

  const variants: Record<string, any> = {
    up: { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } },
    left: { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
    none: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  }

  return (
    <MDiv
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[direction]}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </MDiv>
  )
}
