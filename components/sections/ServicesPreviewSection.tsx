/**
 * =============================================================================
 * SERVICES PREVIEW SECTION - Aperçu des services
 * =============================================================================
 *
 * Section présentant les services principaux
 * avec un lien vers la page Services complète.
 */

'use client'

import { ArrowRight, Globe, Paintbrush, Search, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button, Container, Section, Card } from '@/components/ui'

/* =============================================================================
   DONNÉES DES SERVICES
   ============================================================================= */

const services = [
  {
    icon: Globe,
    title: 'Site Vitrine',
    description:
      'Un site professionnel qui présente votre activité et inspire confiance à vos visiteurs.',
    features: ['Design sur-mesure', 'Responsive', 'Optimisé SEO'],
  },
  {
    icon: Paintbrush,
    title: 'Refonte',
    description:
      'Modernisez votre site existant pour le rendre plus attractif et performant.',
    features: ['Audit complet', 'Nouveau design', 'Migration'],
  },
  {
    icon: Search,
    title: 'Référencement',
    description:
      'Améliorez votre visibilité sur Google pour attirer plus de clients qualifiés.',
    features: ['SEO technique', 'Contenu optimisé', 'Suivi'],
  },
  {
    icon: MessageSquare,
    title: 'Consultation',
    description:
      'Conseils personnalisés pour définir la meilleure stratégie web pour votre projet.',
    features: ['Analyse', 'Recommandations', 'Accompagnement'],
  },
]

/* =============================================================================
   COMPOSANT
   ============================================================================= */

export function ServicesPreviewSection() {
  return (
    <Section spacing="xl">
      <Container>
        {/* ─────────────────────────────────────────
            EN-TÊTE DE SECTION
        ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
            Services
          </span>
          <h2 className="text-heading-1 font-bold text-foreground mb-4">
            Des solutions adaptées à vos besoins
          </h2>
          <p className="text-foreground-secondary">
            Je propose une gamme complète de services pour créer ou améliorer
            votre présence en ligne.
          </p>
        </motion.div>

        {/* ─────────────────────────────────────────
            GRILLE DES SERVICES
        ───────────────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="interactive" className="h-full">
                {/* Icône */}
                <div className="p-3 rounded-xl bg-accent/10 text-accent w-fit mb-4">
                  <service.icon size={24} />
                </div>

                {/* Titre */}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-foreground-secondary text-sm mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-foreground-muted"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ─────────────────────────────────────────
            CTA
        ───────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            as="link"
            href="/services"
            variant="secondary"
            rightIcon={<ArrowRight size={16} />}
          >
            Découvrir tous mes services
          </Button>
        </motion.div>
      </Container>
    </Section>
  )
}
