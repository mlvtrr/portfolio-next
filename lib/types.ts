/**
 * TYPES - Définitions TypeScript pour le portfolio Mael.Web
 *
 * Types simples et essentiels uniquement.
 */

/* =============================================================================
   PROJETS
   ============================================================================= */

/**
 * Catégories de projets disponibles
 */
export type ProjectCategory =
  | 'Site Vitrine'
  | 'E-commerce'
  | 'Application Web'
  | 'Branding'
  | 'Autre'

/**
 * Interface pour un projet (compatible avec lib/projects.ts)
 */
export interface Project {
  id: string
  slug: string
  title: string
  short_description: string
  published: boolean
  date: string
  image?: string
  client?: string
  technologies?: string[]
  category?: ProjectCategory | string
  content: string
  site_url?: string
}

/* =============================================================================
   CONTACT
   ============================================================================= */

/**
 * Données du formulaire de contact
 */
export interface ContactFormInput {
  name: string
  email: string
  subject?: string
  message: string
  budget?: string
}

/**
 * Réponse de l'API contact
 */
export interface ContactFormResponse {
  success: boolean
  message?: string
  error?: string
}

/* =============================================================================
   UI COMPONENTS
   ============================================================================= */

/**
 * Variantes de boutons disponibles
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'

/**
 * Tailles de composants
 */
export type ComponentSize = 'sm' | 'md' | 'lg'

/**
 * Props de base pour les composants avec children
 */
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

/* =============================================================================
   NAVIGATION
   ============================================================================= */

/**
 * Structure d'un lien de navigation
 */
export interface NavLink {
  label: string
  href: string
  isExternal?: boolean
}

/**
 * Liens de navigation principale
 */
export const NAV_LINKS: NavLink[] = [
  { label: 'Accueil', href: '/' },
  { label: 'Projets', href: '/projets' },
  { label: 'Services', href: '/services' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
]
