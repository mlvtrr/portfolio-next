/**
 * =============================================================================
 * BUTTON - Composant bouton réutilisable
 * =============================================================================
 *
 * Un composant bouton flexible avec plusieurs variantes et tailles.
 * Prend en charge le polymorphisme (peut être rendu comme <button> ou <a>).
 *
 * Variantes disponibles :
 * - primary : Bouton principal avec fond orange (CTA)
 * - secondary : Bouton secondaire avec fond sombre
 * - outline : Bouton avec bordure uniquement
 * - ghost : Bouton transparent (pour navigation)
 *
 * Tailles :
 * - sm : Petit (padding réduit)
 * - md : Moyen (défaut)
 * - lg : Grand (pour les CTA importants)
 */

'use client'

import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ButtonVariant, ComponentSize } from '@/lib/types'

/* =============================================================================
   TYPES
   ============================================================================= */

// Props de base partagées entre button et link
interface BaseButtonProps {
  variant?: ButtonVariant
  size?: ComponentSize
  isLoading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  className?: string
  children: React.ReactNode
}

// Props spécifiques pour un bouton HTML
interface ButtonAsButtonProps
  extends BaseButtonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> {
  as?: 'button'
  href?: never
}

// Props spécifiques pour un lien
interface ButtonAsLinkProps
  extends BaseButtonProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> {
  as: 'link'
  href: string
  external?: boolean
}

// Union des deux types
type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

/* =============================================================================
   STYLES
   ============================================================================= */

/**
 * Classes de base communes à toutes les variantes
 */
const baseStyles = [
  'inline-flex items-center justify-center',
  'font-medium',
  'rounded-xl',
  'transition-all duration-300 ease-out',
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
].join(' ')

/**
 * Styles spécifiques à chaque variante
 */
const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-accent text-white',
    'hover:bg-accent-light hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]',
    'active:bg-accent-dark active:scale-[0.98]',
  ].join(' '),

  secondary: [
    'bg-background-secondary text-foreground',
    'border border-border',
    'hover:bg-background-tertiary hover:border-border-hover',
    'active:scale-[0.98]',
  ].join(' '),

  outline: [
    'bg-transparent text-foreground',
    'border border-border',
    'hover:bg-background-secondary hover:border-border-hover',
    'active:scale-[0.98]',
  ].join(' '),

  ghost: [
    'bg-transparent text-foreground-secondary',
    'hover:text-foreground hover:bg-background-secondary/50',
    'active:scale-[0.98]',
  ].join(' '),
}

/**
 * Styles de taille
 */
const sizeStyles: Record<ComponentSize, string> = {
  sm: 'text-sm px-4 py-2 gap-1.5',
  md: 'text-sm px-5 py-2.5 gap-2',
  lg: 'text-base px-6 py-3 gap-2.5',
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

/**
 * Composant Button avec support du polymorphisme
 *
 * @example
 * // Bouton classique
 * <Button variant="primary" onClick={handleClick}>
 *   Cliquez-moi
 * </Button>
 *
 * @example
 * // Bouton comme lien interne
 * <Button as="link" href="/contact" variant="primary">
 *   Me contacter
 * </Button>
 *
 * @example
 * // Bouton comme lien externe
 * <Button as="link" href="https://github.com" external variant="outline">
 *   GitHub
 * </Button>
 */
const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className,
      children,
      ...rest
    } = props

    // Construction des classes CSS
    const buttonClasses = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    )

    // Contenu du bouton (icônes + texte + loader)
    const content = (
      <>
        {/* Spinner de chargement */}
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}

        {/* Icône gauche */}
        {!isLoading && leftIcon && (
          <span className="inline-flex shrink-0">{leftIcon}</span>
        )}

        {/* Texte du bouton */}
        <span>{children}</span>

        {/* Icône droite avec micro-animation */}
        {rightIcon && (
          <motion.span
            className="inline-flex shrink-0"
            animate={{ x: [0, 4, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {rightIcon}
          </motion.span>
        )}
      </>
    )

    // Rendu conditionnel : lien ou bouton
    if ('as' in props && props.as === 'link') {
      const { href, external, as: _, ...linkRest } = rest as ButtonAsLinkProps & typeof rest

      // Lien externe
      if (external) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses}
            {...linkRest}
          >
            {content}
          </a>
        )
      }

      // Lien interne avec Next.js Link
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={buttonClasses}
          {...linkRest}
        >
          {content}
        </Link>
      )
    }

    // Bouton standard
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        disabled={isLoading}
        className={buttonClasses}
        {...(rest as ButtonAsButtonProps)}
      >
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
export type { ButtonProps }
