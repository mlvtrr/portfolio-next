/**
 * =============================================================================
 * HEADER - Navigation principale du site
 * =============================================================================
 *
 * Header fixe avec :
 * - Logo/Nom
 * - Navigation principale
 * - CTA Contact
 * - Menu mobile responsive
 * - Effet glassmorphism au scroll
 */

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { Menu, X, ArrowRight } from 'lucide-react'
import { motion, useScroll } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button, Container } from '@/components/ui'
import { NAV_LINKS } from '@/lib/types'

/* =============================================================================
   COMPOSANT PRINCIPAL
   ============================================================================= */

export function Header() {
  // État du menu mobile
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // État du scroll pour l'effet de fond
  const [isScrolled, setIsScrolled] = useState(false)

  // Chemin actuel pour highlight du lien actif
  const pathname = usePathname()

  // Hook Framer Motion pour le scroll
  const { scrollY } = useScroll()

  /**
   * Effet pour détecter le scroll et appliquer le fond glass
   */
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 20)
    })

    return () => unsubscribe()
  }, [scrollY])

  /**
   * Ferme le menu mobile lors d'un changement de route
   */
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  /**
   * Vérifie si un lien est actif
   */
  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      animate={{
        backgroundColor: isScrolled ? 'rgba(9, 9, 11, 0.8)' : 'rgba(9, 9, 11, 0)',
        backdropFilter: isScrolled ? 'blur(12px)' : 'blur(0px)',
        boxShadow: isScrolled
          ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          : '0 0 0 0 rgba(0, 0, 0, 0)',
        borderBottom: isScrolled
          ? '1px solid rgba(255, 255, 255, 0.08)'
          : '1px solid transparent',
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <Container>
        <nav className="flex items-center justify-between h-20 md:h-24">
          {/* ─────────────────────────────────────────
              LOGO
          ───────────────────────────────────────── */}
          <Link
            href="/"
            className="relative group flex items-center"
          >
            {/* Logo */}
            <Image 
              src="https://i.ibb.co/0R0HQGnW/maybe.png" 
              alt="MAYBE AGENCY Logo" 
              width={80}
              height={80}
              className="w-24 h-24 rounded-2xl group-hover:scale-110 transition-transform"
            />
          </Link>

          {/* ─────────────────────────────────────────
              NAVIGATION DESKTOP
          ───────────────────────────────────────── */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.filter(link => link.href !== '/contact').map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium',
                  'transition-all duration-200',
                  isActiveLink(link.href)
                    ? 'text-foreground bg-background-secondary/50'
                    : 'text-foreground-secondary hover:text-foreground hover:bg-background-secondary/30'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ─────────────────────────────────────────
              CTA CONTACT (Desktop)
          ───────────────────────────────────────── */}
          <div className="hidden md:block">
            <Button
              as="link"
              href="/contact"
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight size={16} />}
            >
              Me contacter
            </Button>
          </div>

          {/* ─────────────────────────────────────────
              BOUTON MENU MOBILE
          ───────────────────────────────────────── */}
          <button
            type="button"
            className={cn(
              'md:hidden p-2 rounded-lg',
              'text-foreground-secondary hover:text-foreground',
              'hover:bg-background-secondary/50',
              'transition-colors'
            )}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </Container>

      {/* ─────────────────────────────────────────
          MENU MOBILE
      ───────────────────────────────────────── */}
      <div
        className={cn(
          'md:hidden',
          'absolute top-full left-0 right-0',
          'bg-background/95 backdrop-blur-xl',
          'border-b border-border',
          'transition-all duration-300',
          isMobileMenuOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        )}
      >
        <Container>
          <nav className="py-4 space-y-1">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block px-4 py-3 rounded-xl text-base font-medium',
                  'transition-all duration-200',
                  isActiveLink(link.href)
                    ? 'text-foreground bg-background-secondary/50'
                    : 'text-foreground-secondary hover:text-foreground hover:bg-background-secondary/30',
                  // Animation d'entrée séquentielle
                  isMobileMenuOpen && 'animate-slide-up',
                )}
                style={{
                  animationDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
    </motion.header>
  )
}
