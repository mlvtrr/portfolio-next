/**
 * =============================================================================
 * FLOATING CTA - Bouton d'appel à l'action flottant
 * =============================================================================
 *
 * Bouton fixe visible sur toutes les pages pour inciter
 * les visiteurs à demander un devis.
 */

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Afficher le CTA après 3 secondes de navigation
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  // Ne pas afficher sur la page contact
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isContactPage = window.location.pathname === '/contact'
      if (isContactPage) {
        setIsVisible(false)
      }
    }
  }, [])

  if (isDismissed) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-24 right-6 z-50 flex items-center gap-2"
        >
          {/* Bouton fermer */}
          <button
            onClick={() => setIsDismissed(true)}
            className="p-1.5 rounded-full bg-background-secondary/80 text-foreground-muted hover:text-foreground transition-colors"
            aria-label="Fermer"
          >
            <X size={14} />
          </button>

          {/* Bouton CTA */}
          <Link
            href="/contact"
            className="group flex items-center gap-3 px-5 py-3 rounded-full bg-accent hover:bg-accent-dark text-white font-medium shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-all duration-300"
          >
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Devis gratuit</span>
            <span className="sm:hidden">Devis</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
