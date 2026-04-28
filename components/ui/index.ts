/**
 * =============================================================================
 * INDEX DES COMPOSANTS UI
 * =============================================================================
 *
 * Point d'entrée centralisé pour tous les composants UI.
 * Permet d'importer plusieurs composants en une seule ligne :
 *
 * import { Button, Card, Input } from '@/components/ui'
 */

// Bouton avec variantes et polymorphisme
export { Button } from './Button'
export type { ButtonProps } from './Button'

// Carte avec effets glassmorphism
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card'
export type { CardProps } from './Card'

// Composants de formulaire
export {
  Input,
  Textarea,
  Select,
  Label,
  FormField,
} from './Input'
export type {
  InputProps,
  TextareaProps,
  SelectProps,
  LabelProps,
  FormFieldProps,
} from './Input'

// Badge / Tag
export { Badge } from './Badge'
export type { BadgeProps, BadgeVariant } from './Badge'

// Conteneur responsive
export { Container } from './Container'
export type { ContainerProps } from './Container'

// Section de page
export { Section } from './Section'
export type { SectionProps } from './Section'

// Animations et interactions
export { AnimatedCounter } from './AnimatedCounter'
export { ScrollProgress } from './ScrollProgress'
export { ScrollToTop } from './ScrollToTop'

// CTA flottant
export { FloatingCTA } from './FloatingCTA'

// Accordion FAQ
export { Accordion } from './Accordion'
