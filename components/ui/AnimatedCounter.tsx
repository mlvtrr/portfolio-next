'use client'

/**
 * =============================================================================
 * ANIMATED COUNTER - Compteur animé au scroll
 * =============================================================================
 *
 * Compteur qui s'anime de 0 à la valeur cible quand il entre dans le viewport.
 * Utilise useSpring de Framer Motion pour une animation fluide.
 *
 * @example
 * <AnimatedCounter value={30} suffix="+" />
 * // Affiche "30+" avec animation
 */

import { useEffect, useRef } from 'react'
import { useInView, useSpring, useTransform, motion } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 2000,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const spring = useSpring(0, {
    duration,
    bounce: 0,
  })

  const display = useTransform(spring, (latest) => {
    return `${prefix}${Math.floor(latest)}${suffix}`
  })

  useEffect(() => {
    if (isInView) {
      spring.set(value)
    }
  }, [isInView, spring, value])

  return <motion.span ref={ref}>{display}</motion.span>
}
