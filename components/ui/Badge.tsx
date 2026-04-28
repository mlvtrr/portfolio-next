/**
 * =============================================================================
 * BADGE - Composant badge/tag réutilisable
 * =============================================================================
 *
 * Utilisé pour afficher des tags, des statuts, des catégories, etc.
 *
 * Variantes :
 * - default : Badge neutre (gris)
 * - accent : Badge avec couleur d'accent (orange)
 * - success : Badge vert (pour statuts positifs)
 * - warning : Badge jaune (pour alertes)
 * - error : Badge rouge (pour erreurs)
 */

import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/* =============================================================================
   TYPES
   ============================================================================= */

type BadgeVariant = 'default' | 'accent' | 'success' | 'warning' | 'error'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: 'sm' | 'md'
}

/* =============================================================================
   STYLES
   ============================================================================= */

const baseStyles = [
  'inline-flex items-center justify-center',
  'font-medium',
  'rounded-full',
  'border',
  'transition-colors duration-200',
].join(' ')

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  accent: 'bg-accent/10 text-accent border-accent/20',
  success: 'bg-green-500/10 text-green-400 border-green-500/20',
  warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  error: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const sizeStyles = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-3 py-1',
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

/**
 * Composant Badge
 *
 * @example
 * <Badge variant="accent">Site Vitrine</Badge>
 * <Badge variant="success">Nouveau</Badge>
 */
const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', size = 'md', className, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export { Badge }
export type { BadgeProps, BadgeVariant }
