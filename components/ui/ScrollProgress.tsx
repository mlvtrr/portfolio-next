'use client'

/**
 * =============================================================================
 * SCROLL PROGRESS - Barre de progression du scroll
 * =============================================================================
 *
 * Barre horizontale fixée en haut de la page qui indique
 * la progression du scroll. Gradient orange avec glow.
 */

import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #f97316, #fb923c, #f97316)',
        boxShadow: '0 0 10px rgba(249, 115, 22, 0.5)',
      }}
    />
  )
}
