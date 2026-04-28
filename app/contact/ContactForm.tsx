/**
 * =============================================================================
 * CONTACT FORM - Formulaire de contact client
 * =============================================================================
 *
 * Formulaire avec validation côté client et soumission vers l'API.
 * Utilise react-hot-toast pour les notifications.
 */

'use client'

import { useState } from 'react'
import { Send, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button, Input, Textarea, FormField } from '@/components/ui'
import { isValidEmail } from '@/lib/utils'

/* =============================================================================
   TYPES
   ============================================================================= */

interface FormData {
  name: string
  email: string
  subject: string
  message: string
  budget: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

/* =============================================================================
   COMPOSANT
   ============================================================================= */

export function ContactForm() {
  // État du formulaire
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: '',
  })

  // État des erreurs de validation
  const [errors, setErrors] = useState<FormErrors>({})

  // État de chargement
  const [isSubmitting, setIsSubmitting] = useState(false)

  // État de succès (pour afficher un message de confirmation)
  const [isSuccess, setIsSuccess] = useState(false)

  /**
   * Valide les données du formulaire
   */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Validation du nom
    if (!formData.name.trim()) {
      newErrors.name = 'Veuillez entrer votre nom'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères'
    }

    // Validation de l'email
    if (!formData.email.trim()) {
      newErrors.email = 'Veuillez entrer votre email'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Veuillez entrer un email valide'
    }

    // Validation du message
    if (!formData.message.trim()) {
      newErrors.message = 'Veuillez décrire votre projet'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Votre message doit contenir au moins 10 caractères'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  /**
   * Gère la soumission du formulaire
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!validateForm()) {
      toast.error('Veuillez corriger les erreurs du formulaire')
      return
    }

    setIsSubmitting(true)

    try {
      // Envoi vers l'API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erreur lors de l\'envoi')
      }

      // Succès
      setIsSuccess(true)
      toast.success('Message envoyé avec succès !')

      // Reset du formulaire
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        budget: '',
      })
    } catch (error) {
      console.error('Erreur:', error)
      toast.error('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsSubmitting(false)
    }
  }

  /**
   * Gère les changements de champs
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    // Effacer l'erreur quand l'utilisateur modifie le champ
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  // Message de succès
  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
          <Send size={24} className="text-accent" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Message envoyé !
        </h3>
        <p className="text-foreground-secondary mb-6">
          Merci pour votre message. Je vous répondrai dans les plus brefs délais.
        </p>
        <Button
          variant="outline"
          onClick={() => setIsSuccess(false)}
        >
          Envoyer un autre message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Nom et Email sur la même ligne */}
      <div className="grid sm:grid-cols-2 gap-6">
        <FormField
          label="Nom"
          htmlFor="name"
          required
          error={errors.name}
        >
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Votre nom"
            value={formData.name}
            onChange={handleChange}
            error={!!errors.name}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField
          label="Email"
          htmlFor="email"
          required
          error={errors.email}
        >
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="votre@email.com"
            value={formData.email}
            onChange={handleChange}
            error={!!errors.email}
            disabled={isSubmitting}
          />
        </FormField>
      </div>

      {/* Sujet */}
      <FormField
        label="Sujet"
        htmlFor="subject"
      >
        <Input
          id="subject"
          name="subject"
          type="text"
          placeholder="Ex: Création d'un site vitrine"
          value={formData.subject}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </FormField>

      {/* Budget */}
      <FormField
        label="Budget estimé"
        htmlFor="budget"
        hint="Optionnel - Indiquez votre budget en euros"
      >
        <Input
          id="budget"
          name="budget"
          type="text"
          placeholder="Ex: 300€"
          value={formData.budget}
          onChange={handleChange}
          disabled={isSubmitting}
        />
      </FormField>

      {/* Message */}
      <FormField
        label="Votre message"
        htmlFor="message"
        required
        error={errors.message}
      >
        <Textarea
          id="message"
          name="message"
          placeholder="Décrivez votre projet, vos objectifs, vos contraintes..."
          value={formData.message}
          onChange={handleChange}
          error={!!errors.message}
          disabled={isSubmitting}
          rows={6}
        />
      </FormField>

      {/* Bouton de soumission */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
        rightIcon={!isSubmitting ? <Send size={18} /> : undefined}
      >
        {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
      </Button>

      {/* Note RGPD */}
      <p className="text-xs text-foreground-muted text-center">
        En soumettant ce formulaire, vous acceptez que vos données soient utilisées
        pour vous recontacter dans le cadre de votre demande.
      </p>
    </form>
  )
}
