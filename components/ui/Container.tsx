/**
 * =============================================================================
 * CONTAINER - Composant conteneur responsive
 * =============================================================================
 *
 * Wrapper pour centrer et limiter la largeur du contenu.
 * Applique les marges et padding standards du design system.
 */

import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/* =============================================================================
   TYPES
   ============================================================================= */

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  /** Taille maximale du conteneur */
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  /** Balise HTML à utiliser */
  as?: 'div' | 'section' | 'article' | 'main'
}

/* =============================================================================
   STYLES
   ============================================================================= */

const baseStyles = 'mx-auto px-4 sm:px-6 lg:px-8'

const sizeStyles = {
  sm: 'max-w-3xl',      // 768px
  md: 'max-w-5xl',      // 1024px
  lg: 'max-w-6xl',      // 1152px
  xl: 'max-w-7xl',      // 1280px
  full: 'max-w-full',   // Pas de limite
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

/**
 * Conteneur responsive avec largeur maximale configurable
 *
 * @example
 * <Container size="lg">
 *   <h1>Mon contenu centré</h1>
 * </Container>
 */
const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ size = 'xl', as: Component = 'div', className, children, ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(baseStyles, sizeStyles[size], className)}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Container.displayName = 'Container'

export { Container }
export type { ContainerProps }
