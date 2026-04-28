/**
 * =============================================================================
 * ABOUT PREVIEW SECTION - Aperçu de la section À propos
 * =============================================================================
 *
 * Section courte présentant rapidement le créateur
 * avec un lien vers la page complète À propos.
 */

'use client'

import { ArrowRight, Code2, Palette, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button, Container, Section } from '@/components/ui'

/* =============================================================================
   DONNÉES
   ============================================================================= */

const skills = [
  {
    icon: Palette,
    title: 'Design',
    description: 'Interfaces modernes et élégantes qui captivent vos visiteurs',
  },
  {
    icon: Code2,
    title: 'Développement',
    description: 'Code propre et performant avec les technologies modernes',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Sites rapides et optimisés pour le référencement',
  },
]

/* =============================================================================
   ANIMATIONS
   ============================================================================= */

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

export function AboutPreviewSection() {
  return (
    <Section spacing="xl" background="secondary">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ─────────────────────────────────────────
              COLONNE GAUCHE - Texte
          ───────────────────────────────────────── */}
          <motion.div {...fadeInUp}>
            {/* Surtitre */}
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              À propos
            </span>

            {/* Titre */}
            <h2 className="text-heading-1 font-bold text-foreground mb-6">
              Votre partenaire pour une présence web qui fait la différence
            </h2>

            {/* Description */}
            <p className="text-foreground-secondary mb-4">
              Je suis Mael, créateur web indépendant passionné par le design et
              la performance. Mon objectif : vous aider à vous démarquer avec
              un site qui reflète vraiment votre expertise.
            </p>
            <p className="text-foreground-secondary mb-8">
              Chaque projet est une collaboration unique où je m&apos;investis
              pleinement pour comprendre vos besoins et créer une solution
              sur-mesure qui convertit.
            </p>

            {/* CTA */}
            <Button
              as="link"
              href="/a-propos"
              variant="outline"
              rightIcon={<ArrowRight size={16} />}
            >
              En savoir plus sur mon parcours
            </Button>
          </motion.div>

          {/* ─────────────────────────────────────────
              COLONNE DROITE - Compétences
          ───────────────────────────────────────── */}
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-background-secondary/50 border border-border hover:border-border-hover transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  {/* Icône */}
                  <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent/20 transition-colors">
                    <skill.icon size={24} />
                  </div>

                  {/* Contenu */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {skill.title}
                    </h3>
                    <p className="text-sm text-foreground-secondary">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
