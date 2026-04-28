/**
 * =============================================================================
 * INPUT - Composants de formulaire réutilisables
 * =============================================================================
 *
 * Ce fichier contient les composants de formulaire :
 * - Input : Champ de saisie texte
 * - Textarea : Zone de texte multiligne
 * - Select : Menu déroulant
 * - Label : Étiquette de champ
 *
 * Tous les composants suivent le même style visuel avec :
 * - Fond sombre semi-transparent
 * - Bordure subtile
 * - États focus avec accent orange
 * - Support des états d'erreur
 */

'use client'

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/* =============================================================================
   STYLES PARTAGÉS
   ============================================================================= */

const inputBaseStyles = [
  'w-full',
  'px-4 py-3',
  'bg-background-secondary/50',
  'border border-border',
  'rounded-xl',
  'text-foreground',
  'placeholder:text-foreground-muted',
  'transition-all duration-200',
  'focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20',
  'hover:border-border-hover',
  'disabled:opacity-50 disabled:cursor-not-allowed',
].join(' ')

const errorStyles = 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20'

/* =============================================================================
   INPUT
   ============================================================================= */

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

/**
 * Champ de saisie texte avec support d'icônes
 *
 * @example
 * <Input
 *   type="email"
 *   placeholder="votre@email.com"
 *   leftIcon={<Mail size={18} />}
 * />
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, leftIcon, rightIcon, ...props }, ref) => {
    // Si des icônes sont présentes, on wrap l'input
    if (leftIcon || rightIcon) {
      return (
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-muted">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              inputBaseStyles,
              error && errorStyles,
              leftIcon && 'pl-11',
              rightIcon && 'pr-11',
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground-muted">
              {rightIcon}
            </div>
          )}
        </div>
      )
    }

    return (
      <input
        ref={ref}
        className={cn(inputBaseStyles, error && errorStyles, className)}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'

/* =============================================================================
   TEXTAREA
   ============================================================================= */

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

/**
 * Zone de texte multiligne
 *
 * @example
 * <Textarea
 *   placeholder="Décrivez votre projet..."
 *   rows={5}
 * />
 */
const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          inputBaseStyles,
          'resize-none min-h-[120px]',
          error && errorStyles,
          className
        )}
        {...props}
      />
    )
  }
)

Textarea.displayName = 'Textarea'

/* =============================================================================
   SELECT
   ============================================================================= */

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
}

/**
 * Menu déroulant
 *
 * @example
 * <Select>
 *   <option value="">Sélectionnez une option</option>
 *   <option value="1">Option 1</option>
 * </Select>
 */
const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          inputBaseStyles,
          'cursor-pointer appearance-none',
          'bg-[url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23a1a1aa\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")]',
          'bg-no-repeat bg-[right_1rem_center]',
          'pr-10',
          error && errorStyles,
          className
        )}
        {...props}
      >
        {children}
      </select>
    )
  }
)

Select.displayName = 'Select'

/* =============================================================================
   LABEL
   ============================================================================= */

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean
}

/**
 * Étiquette de champ de formulaire
 *
 * @example
 * <Label htmlFor="email" required>
 *   Adresse email
 * </Label>
 */
const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, required, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          'block text-sm font-medium text-foreground mb-2',
          className
        )}
        {...props}
      >
        {children}
        {required && (
          <span className="text-accent ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
    )
  }
)

Label.displayName = 'Label'

/* =============================================================================
   FORM FIELD (Wrapper)
   ============================================================================= */

interface FormFieldProps {
  label?: string
  htmlFor?: string
  required?: boolean
  error?: string
  hint?: string
  children: React.ReactNode
  className?: string
}

/**
 * Wrapper complet pour un champ de formulaire avec label, erreur et hint
 *
 * @example
 * <FormField label="Email" htmlFor="email" required error={errors.email}>
 *   <Input id="email" type="email" error={!!errors.email} />
 * </FormField>
 */
function FormField({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('space-y-1', className)}>
      {label && (
        <Label htmlFor={htmlFor} required={required}>
          {label}
        </Label>
      )}
      {children}
      {error && (
        <p className="text-sm text-red-400 mt-1" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="text-sm text-foreground-muted mt-1">{hint}</p>
      )}
    </div>
  )
}

/* =============================================================================
   EXPORTS
   ============================================================================= */

export {
  Input,
  Textarea,
  Select,
  Label,
  FormField,
}
export type { InputProps, TextareaProps, SelectProps, LabelProps, FormFieldProps }
