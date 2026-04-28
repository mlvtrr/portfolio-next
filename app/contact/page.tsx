/**
 * =============================================================================
 * PAGE CONTACT - Formulaire de contact amélioré
 * =============================================================================
 *
 * Page de contact avec validation en temps réel,
 * feedback utilisateur et états de chargement.
 */

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { Container, Section, Button, Badge } from '@/components/ui'
import { Header, Footer } from '@/components/layout'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Effacer l'erreur quand l'utilisateur corrige
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom est requis'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'L\'email est requis'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'L\'email n\'est pas valide'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Le message est requis'
    } else if (formData.message.length < 20) {
      newErrors.message = 'Le message doit contenir au moins 20 caractères'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Timeout de 15 secondes pour éviter les requêtes qui bloquent
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '', budget: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      // Gérer le timeout spécifiquement
      if (error instanceof Error && error.name === 'AbortError') {
        console.error('Request timeout')
      }
      setSubmitStatus('error')
    } finally {
      clearTimeout(timeoutId)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Header />
      <main className="pt-16 md:pt-20">
        <Section spacing="lg">
          <Container>
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Informations de contact */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="space-y-8">
                    {/* En-tête */}
                    <div>
                      <h1 className="text-display font-bold text-foreground mb-4">
                        Contactez-moi
                      </h1>
                      <p className="text-body-lg text-foreground-secondary">
                        Discutons de votre projet web. Je suis disponible 24h/24 et 7j/7
                        pour répondre à toutes vos demandes.
                      </p>
                    </div>

                    {/* Coordonnées */}
                    <div className="space-y-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                          <Mail className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">Email</div>
                          <div className="text-foreground-secondary">contact@maybe-agency.site</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                          <Phone className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">Téléphone</div>
                          <div className="text-foreground-secondary">06 38 23 19 57</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-accent/10 border border-accent/20">
                          <MapPin className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <div className="font-medium text-foreground">Localisation</div>
                          <div className="text-foreground-secondary">France, Paris</div>
                        </div>
                      </div>
                    </div>

                    {/* Temps de réponse */}
                    <div className="p-6 rounded-2xl bg-background-secondary/50 border border-border">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="accent">Réponse rapide</Badge>
                      </div>
                      <p className="text-sm text-foreground-secondary">
                        Je suis disponible 24h/24 et 7j/7 pour répondre à vos demandes.
                        Les urgences sont traitées en priorité.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Formulaire */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="lg:col-span-1"
                >
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* En-tête formulaire */}
                    <div className="text-center mb-8">
                      <h2 className="text-2xl font-bold text-foreground mb-2">
                        Envoyez votre message
                      </h2>
                      <p className="text-foreground-secondary">
                        Remplissez ce formulaire et je vous recontacterai rapidement.
                      </p>
                    </div>

                    {/* Message de statut */}
                    {submitStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400"
                      >
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 flex-shrink-0" />
                          <div>
                            <div className="font-medium">Message envoyé avec succès !</div>
                            <div className="text-sm">Je vous répondrai dans les plus brefs délais.</div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {submitStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400"
                      >
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-5 h-5 flex-shrink-0" />
                          <div>
                            <div className="font-medium">Erreur lors de l&apos;envoi</div>
                            <div className="text-sm">Veuillez réessayer ou me contacter directement.</div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Champs du formulaire */}
                    <div className="space-y-6">
                      {/* Nom */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 bg-background-secondary/50 border rounded-xl text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all ${
                            errors.name ? 'border-red-500/50 focus:border-red-500/50' : 'border-border focus:border-accent/50'
                          }`}
                          placeholder="Jean Dupont"
                          disabled={isSubmitting}
                        />
                        {errors.name && (
                          <p className="text-sm text-red-400 mt-1">{errors.name}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 bg-background-secondary/50 border rounded-xl text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all ${
                            errors.email ? 'border-red-500/50 focus:border-red-500/50' : 'border-border focus:border-accent/50'
                          }`}
                          placeholder="jean@exemple.com"
                          disabled={isSubmitting}
                        />
                        {errors.email && (
                          <p className="text-sm text-red-400 mt-1">{errors.email}</p>
                        )}
                      </div>

                      {/* Sujet */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Sujet
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background-secondary/50 border border-border rounded-xl text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                          placeholder="Demande de devis pour site web"
                          disabled={isSubmitting}
                        />
                      </div>

                      {/* Budget */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Budget prévisionnel
                        </label>
                        <input
                          type="text"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-background-secondary/50 border border-border rounded-xl text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/50 transition-all"
                          placeholder="Ex: 300€"
                          disabled={isSubmitting}
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={6}
                          className={`w-full px-4 py-3 bg-background-secondary/50 border rounded-xl text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all resize-none ${
                            errors.message ? 'border-red-500/50 focus:border-red-500/50' : 'border-border focus:border-accent/50'
                          }`}
                          placeholder="Décrivez votre projet, vos objectifs, et ce que vous attendez de notre collaboration..."
                          disabled={isSubmitting}
                        />
                        {errors.message && (
                          <p className="text-sm text-red-400 mt-1">{errors.message}</p>
                        )}
                        <div className="text-right mt-1">
                          <span className="text-xs text-foreground-muted">
                            {formData.message.length}/500 caractères
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bouton d'envoi */}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                      rightIcon={<Send size={18} />}
                      className="w-full"
                    >
                      {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                    </Button>
                  </form>
                </motion.div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  )
}
