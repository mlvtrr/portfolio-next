/**
 * =============================================================================
 * PAGE D'ACCUEIL - Home Page
 * =============================================================================
 *
 * Page principale du portfolio avec :
 * - Hero section avec CTA
 * - Aperçu À propos
 * - Aperçu des services
 * - Section CTA finale
 *
 * ISR: Revalidation toutes les heures pour optimiser les performances
 */

import {
  HeroSection,
  AboutPreviewSection,
  ServicesPreviewSection,
  CTASection,
} from '@/components/sections'

// ISR: Revalide la page toutes les heures (3600 secondes)
export const revalidate = 3600

export default function HomePage() {
  return (
    <>
      {/* Section héro avec titre principal et CTAs */}
      <HeroSection />

      {/* Aperçu de la section À propos */}
      <AboutPreviewSection />

      {/* Aperçu des services */}
      <ServicesPreviewSection />

      {/* Section CTA finale */}
      <CTASection />
    </>
  )
}
