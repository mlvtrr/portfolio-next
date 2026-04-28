/**
 * =============================================================================
 * SECTION - Composant de section avec espacement standardisé
 * =============================================================================
 *
 * Wrapper pour les sections de page avec :
 * - Padding vertical standardisé
 * - Support optionnel du conteneur intégré
 * - Classes utilitaires pour le fond
 */

import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import { Container } from './Container'

/* =============================================================================
   TYPES
   ============================================================================= */

interface SectionProps extends HTMLAttributes<HTMLElement> {
  /** Espacement vertical */
  spacing?: 'sm' | 'md' | 'lg' | 'xl'
  /** Inclure un Container automatiquement */
  container?: boolean
  /** Taille du container si activé */
  containerSize?: 'sm' | 'md' | 'lg' | 'xl'
  /** Variante de fond */
  background?: 'default' | 'secondary' | 'gradient'
}

/* =============================================================================
   STYLES
   ============================================================================= */

const spacingStyles = {
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
  xl: 'py-24 md:py-32',
}

const backgroundStyles = {
  default: '',
  secondary: 'bg-background-secondary/30',
  gradient: 'gradient-hero',
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

/**
 * Section de page avec espacement et fond configurables
 *
 * @example
 * // Section simple
 * <Section spacing="lg">
 *   <Container>Contenu</Container>
 * </Section>
 *
 * @example
 * // Section avec container intégré
 * <Section spacing="lg" container>
 *   <h2>Titre</h2>
 * </Section>
 */
const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      spacing = 'lg',
      container = false,
      containerSize = 'xl',
      background = 'default',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const content = container ? (
      <Container size={containerSize}>{children}</Container>
    ) : (
      children
    )

    return (
      <section
        ref={ref}
        className={cn(
          spacingStyles[spacing],
          backgroundStyles[background],
          className
        )}
        {...props}
      >
        {content}
      </section>
    )
  }
)

Section.displayName = 'Section'

export { Section }
export type { SectionProps }
