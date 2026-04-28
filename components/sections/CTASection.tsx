/**
 * =============================================================================
 * CTA SECTION - Section d'appel à l'action
 * =============================================================================
 *
 * Section finale de la page d'accueil incitant à prendre contact.
 */

'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button, Container, Section } from '@/components/ui'

export function CTASection() {
  return (
    <Section spacing="xl">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center"
        >
          {/* Fond décoratif */}
          <div className="absolute inset-0 -z-10 rounded-3xl overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse at center, rgba(249, 115, 22, 0.15), transparent 70%)`,
              }}
            />
            <div className="absolute inset-0 bg-background-secondary/30 border border-border rounded-3xl" />
          </div>

          <div className="py-16 px-8 md:py-20 md:px-16">
            {/* Surtitre */}
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              Prêt à démarrer ?
            </span>

            {/* Titre */}
            <h2 className="text-heading-1 md:text-display font-bold text-foreground mb-4">
              Transformons votre vision en réalité
            </h2>

            {/* Description */}
            <p className="text-foreground-secondary max-w-xl mx-auto mb-8">
              Discutons de votre projet et voyons ensemble comment créer
              un site web qui vous ressemble et qui convertit vos visiteurs
              en clients.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                as="link"
                href="/contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
              >
                Démarrer un projet
              </Button>
              <Button
                as="link"
                href="/services"
                variant="ghost"
                size="lg"
              >
                Découvrir mes services
              </Button>
            </div>

            {/* Note rassurante */}
            <p className="text-sm text-foreground-muted mt-8">
              Réponse sous 24h • Premier échange gratuit • Sans engagement
            </p>
          </div>
        </motion.div>
      </Container>
    </Section>
  )
}
