/**
 * FEATURED PROJECTS SECTION - Projets mis en avant
 *
 * Section des projets récents - CARTES SUPPRIMÉES
 */

import { ArrowRight } from 'lucide-react'
import { Button, Container, Section } from '@/components/ui'

export async function FeaturedProjectsSection() {
  return (
    <Section className="py-20 md:py-28">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-display font-bold text-foreground mb-6">
            Projets <span className="text-accent">récents</span>
          </h2>
          <p className="text-body-lg text-foreground-secondary max-w-2xl mx-auto">
            Découvrez mes dernières réalisations web, conçues avec passion et expertise.
          </p>
        </div>

        {/* Grille de projets - VIDÉE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Les cartes de projets ont été complètement supprimées */}
        </div>

        <div className="text-center mt-12">
          <Button as="link" href="/projets" size="lg">
            Voir tous les projets
            <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </Container>
    </Section>
  )
}
