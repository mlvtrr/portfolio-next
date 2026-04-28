/**
 * =============================================================================
 * CARD - Composant carte réutilisable
 * =============================================================================
 *
 * Un composant carte flexible avec effet glassmorphism.
 * Peut être utilisé pour afficher des projets, des services, etc.
 *
 * Variantes :
 * - default : Carte standard avec fond glass
 * - elevated : Carte avec ombre portée plus prononcée
 * - interactive : Carte avec effets hover (pour les liens)
 */

import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/* =============================================================================
   TYPES
   ============================================================================= */

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'interactive'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  as?: 'div' | 'article' | 'section'
}

/* =============================================================================
   STYLES
   ============================================================================= */

const baseStyles = [
  'rounded-2xl',
  'bg-background-secondary/50',
  'border border-border',
  'backdrop-blur-sm',
].join(' ')

const variantStyles = {
  default: '',
  elevated: 'shadow-lg shadow-black/20',
  interactive: [
    'transition-all duration-300 ease-out',
    'hover:bg-background-secondary/70',
    'hover:border-border-hover',
    'hover:-translate-y-1',
    'hover:shadow-lg hover:shadow-black/20',
    'cursor-pointer',
  ].join(' '),
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/* =============================================================================
   COMPOSANT PRINCIPAL
   ============================================================================= */

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = 'default',
      padding = 'md',
      as: Component = 'div',
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          paddingStyles[padding],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    )
  }
)

Card.displayName = 'Card'

/* =============================================================================
   SOUS-COMPOSANTS
   ============================================================================= */

/**
 * En-tête de carte
 */
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mb-4', className)}
      {...props}
    >
      {children}
    </div>
  )
)

CardHeader.displayName = 'CardHeader'

/**
 * Titre de carte
 */
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h2' | 'h3' | 'h4'
}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as: Component = 'h3', className, children, ...props }, ref) => (
    <Component
      ref={ref}
      className={cn('text-xl font-semibold text-foreground', className)}
      {...props}
    >
      {children}
    </Component>
  )
)

CardTitle.displayName = 'CardTitle'

/**
 * Description de carte
 */
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-foreground-secondary mt-1', className)}
      {...props}
    >
      {children}
    </p>
  )
)

CardDescription.displayName = 'CardDescription'

/**
 * Contenu de carte
 */
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('', className)}
      {...props}
    >
      {children}
    </div>
  )
)

CardContent.displayName = 'CardContent'

/**
 * Pied de carte
 */
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('mt-4 pt-4 border-t border-border flex items-center', className)}
      {...props}
    >
      {children}
    </div>
  )
)

CardFooter.displayName = 'CardFooter'

/* =============================================================================
   EXPORTS
   ============================================================================= */

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
}
export type { CardProps }
