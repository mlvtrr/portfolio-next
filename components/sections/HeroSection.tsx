/**
 * =============================================================================
 * HERO SECTION - Section d'accroche principale
 * =============================================================================
 *
 * Première section visible sur la page d'accueil.
 * Contient :
 * - Titre principal avec animation
 * - Tagline/description
 * - CTAs (Contact + Projets)
 * - Indicateur de scroll
 */

'use client'

import { ArrowRight, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button, Container, AnimatedCounter } from '@/components/ui'

/* =============================================================================
   ANIMATIONS
   ============================================================================= */

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
      {/* Gradient de fond animé */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249, 115, 22, 0.15), transparent)`,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Cercles décoratifs animés */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-48 h-48 bg-accent/5 rounded-full blur-3xl -z-10"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -15, 0],
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      <Container>
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* ─────────────────────────────────────────
              BADGE / STATUT
          ───────────────────────────────────────── */}
          <motion.div variants={fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Disponible pour de nouveaux projets
            </span>
          </motion.div>

          {/* ─────────────────────────────────────────
              TITRE PRINCIPAL
          ───────────────────────────────────────── */}
          <motion.h1
            variants={fadeInUp}
            className="text-display-lg md:text-display-xl font-bold text-foreground mb-6 text-balance"
          >
            Votre site pro en <span className="text-accent">moins d&apos;une semaine</span>,{' '}
            à un <span className="text-accent">prix abordable</span>
          </motion.h1>

          {/* ─────────────────────────────────────────
              DESCRIPTION
          ───────────────────────────────────────── */}
          <motion.p
            variants={fadeInUp}
            className="text-body-lg md:text-xl text-foreground-secondary max-w-2xl mx-auto mb-10"
          >
            Artisans, commerçants, indépendants : je crée des sites web professionnels
            qui inspirent confiance et attirent de nouveaux clients, sans exploser votre budget.
          </motion.p>

          {/* ─────────────────────────────────────────
              CTAs
          ───────────────────────────────────────── */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              as="link"
              href="/contact"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={18} />}
            >
              Demander un devis gratuit
            </Button>
            <Button
              as="link"
              href="/projets"
              variant="secondary"
              size="lg"
            >
              Voir mes réalisations
            </Button>
          </motion.div>

          {/* ─────────────────────────────────────────
              STATISTIQUES RAPIDES
          ───────────────────────────────────────── */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 pt-8 border-t border-border grid grid-cols-4 gap-6 max-w-xl mx-auto"
          >
            {[
              { value: 5, suffix: '+', label: 'Années d\'expérience' },
              { value: 15, suffix: '+', label: 'Projets livrés' },
              { value: 100, suffix: '%', label: 'Clients satisfaits' },
              { value: 4.9, suffix: '/5', label: 'Note moyenne' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-foreground">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-foreground-muted mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* ─────────────────────────────────────────
          INDICATEUR DE SCROLL
      ───────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-foreground-muted">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="p-2 rounded-full border border-accent/30 text-accent bg-accent/5"
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
