/**
 * =============================================================================
 * ANIMATION COMPONENTS - Composants d'animation réutilisables
 * =============================================================================
 *
 * Utilise Framer Motion pour des animations fluides et performantes.
 */

'use client'

import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { cn } from '@/lib/utils'

/* =============================================================================
   VARIANTS D'ANIMATION
   ============================================================================= */

const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const slideInLeftVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0 },
}

const slideInRightVariants: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
}

const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
}

/* =============================================================================
   ANIMATED SECTION
   ============================================================================= */

type AnimationType = 'fadeInUp' | 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'scaleIn'

interface AnimatedSectionProps {
  children: React.ReactNode
  className?: string
  animation?: AnimationType
  delay?: number
  duration?: number
  once?: boolean
}

const animationVariants: Record<AnimationType, Variants> = {
  fadeInUp: fadeInUpVariants,
  fadeIn: fadeInVariants,
  slideInLeft: slideInLeftVariants,
  slideInRight: slideInRightVariants,
  scaleIn: scaleInVariants,
}

/**
 * Section avec animation au scroll
 */
export function AnimatedSection({
  children,
  className,
  animation = 'fadeInUp',
  delay = 0,
  duration = 0.6,
  once = true,
}: AnimatedSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={animationVariants[animation]}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* =============================================================================
   STAGGERED LIST
   ============================================================================= */

interface StaggeredListProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  once?: boolean
}

/**
 * Container pour une liste avec animation décalée (stagger)
 * Les enfants s'animent un par un
 */
export function StaggeredList({
  children,
  className,
  staggerDelay = 0.1,
  once = true,
}: StaggeredListProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-50px' })

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
      className={className}
    >
      {Array.isArray(children)
        ? children.map((child, index) => (
            <motion.div key={index} variants={itemVariants}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  )
}

/* =============================================================================
   FADE IN WRAPPER
   ============================================================================= */

interface FadeInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  duration?: number
}

/**
 * Wrapper simple pour fade-in avec direction optionnelle
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  direction = 'up',
  duration = 0.5,
}: FadeInProps) {
  const directionOffset = {
    up: { y: 20 },
    down: { y: -20 },
    left: { x: 20 },
    right: { x: -20 },
    none: {},
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...directionOffset[direction],
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* =============================================================================
   GRADIENT MORPHING BACKGROUND
   ============================================================================= */

interface GradientBackgroundProps {
  className?: string
}

/**
 * Fond avec gradient animé (morphing)
 */
export function GradientBackground({ className }: GradientBackgroundProps) {
  return (
    <div className={cn('absolute inset-0 -z-10 overflow-hidden', className)}>
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249, 115, 22, 0.15), transparent)',
            'radial-gradient(ellipse 60% 40% at 40% -10%, rgba(249, 115, 22, 0.12), transparent)',
            'radial-gradient(ellipse 70% 45% at 60% -15%, rgba(249, 115, 22, 0.18), transparent)',
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249, 115, 22, 0.15), transparent)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </div>
  )
}

/* =============================================================================
   PAGE TRANSITION WRAPPER
   ============================================================================= */

interface PageTransitionProps {
  children: React.ReactNode
}

/**
 * Wrapper pour transitions de page fluides
 */
export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{
        duration: 0.3,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

/* =============================================================================
   HOVER SCALE
   ============================================================================= */

interface HoverScaleProps {
  children: React.ReactNode
  className?: string
  scale?: number
}

/**
 * Wrapper avec effet de scale au hover
 */
export function HoverScale({
  children,
  className,
  scale = 1.02,
}: HoverScaleProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

/* =============================================================================
   PULSE ANIMATION
   ============================================================================= */

interface PulseProps {
  children: React.ReactNode
  className?: string
}

/**
 * Animation de pulsation subtile
 */
export function Pulse({ children, className }: PulseProps) {
  return (
    <motion.div
      className={className}
      animate={{
        scale: [1, 1.02, 1],
        opacity: [1, 0.9, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}

/* =============================================================================
   FLOATING ELEMENT
   ============================================================================= */

interface FloatingProps {
  children: React.ReactNode
  className?: string
  amplitude?: number
  duration?: number
}

/**
 * Élément flottant avec animation subtile
 */
export function Floating({
  children,
  className,
  amplitude = 10,
  duration = 3,
}: FloatingProps) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-amplitude / 2, amplitude / 2, -amplitude / 2],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}
