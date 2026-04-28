'use client'

/**
 * =============================================================================
 * SPOTLIGHT CURSOR - Lumière suivant le curseur
 * =============================================================================
 *
 * Radial gradient qui suit le curseur avec un effet de spring fluide.
 * Désactivé sur mobile pour les performances (hidden md:block).
 * Utilise mounted check pour éviter les erreurs d'hydratation SSR.
 */

import { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function SpotlightCursor() {
  const [mounted, setMounted] = useState(false)

  // Motion values pour la position du curseur
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Springs pour un mouvement fluide
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 20 })

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Éviter les erreurs d'hydratation SSR
  if (!mounted) {
    return null
  }

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none hidden md:block"
      style={{
        zIndex: -10,
        background: 'transparent',
      }}
      aria-hidden="true"
    >
      <motion.div
        className="absolute"
        style={{
          width: 600,
          height: 600,
          x: smoothX,
          y: smoothY,
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(249, 115, 22, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  )
}
