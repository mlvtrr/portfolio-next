/**
 * =============================================================================
 * TESTIMONIALS SECTION - Section témoignages clients
 * =============================================================================
 *
 * Affiche les témoignages clients dans un format carousel élégant.
 * Utilise des témoignages placeholder en attendant les vrais retours clients.
 */

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { Container, Section } from '@/components/ui'

/* =============================================================================
   DONNÉES PLACEHOLDER
   ============================================================================= */

interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  quote: string
  rating: number
}

/**
 * Témoignages placeholder - À remplacer par de vrais témoignages
 * Ces exemples illustrent le type de retours attendus
 */
const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marie Dupont',
    role: 'Gérante',
    company: 'Salon de Beauté Élégance',
    quote:
      'Un travail remarquable ! Mon nouveau site reflète parfaitement l\'image premium de mon salon. Les réservations en ligne ont triplé depuis le lancement.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Pierre Martin',
    role: 'Fondateur',
    company: 'Cabinet Martin & Associés',
    quote:
      'Professionnalisme et réactivité exemplaires. Le site inspire confiance à nos clients dès la première visite. Un investissement qui se rentabilise très rapidement.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Sophie Bernard',
    role: 'Artisan Créatrice',
    company: 'Atelier Sophie B.',
    quote:
      'Mael a su capturer l\'essence de mon travail artisanal dans un design moderne et élégant. Je reçois régulièrement des compliments sur mon site.',
    rating: 5,
  },
]

/* =============================================================================
   COMPOSANT ÉTOILES
   ============================================================================= */

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          size={16}
          className={
            index < rating
              ? 'fill-accent text-accent'
              : 'fill-transparent text-foreground-muted/30'
          }
        />
      ))}
    </div>
  )
}

/* =============================================================================
   COMPOSANT PRINCIPAL
   ============================================================================= */

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  // Auto-rotation toutes les 6 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setDirection(-1)
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    )
  }

  const goToNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  const currentTestimonial = testimonials[currentIndex]

  /* ─────────────────────────────────────────
     VARIANTS D'ANIMATION
  ───────────────────────────────────────── */

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  }

  return (
    <Section spacing="lg">
      <Container>
        {/* ─────────────────────────────────────────
            EN-TÊTE
        ───────────────────────────────────────── */}
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
            Témoignages
          </span>
          <h2 className="text-headline font-bold text-foreground mb-4">
            Ce que disent mes clients
          </h2>
          <p className="text-body text-foreground-secondary max-w-2xl mx-auto">
            La satisfaction de mes clients est ma priorité. Voici quelques retours
            sur notre collaboration.
          </p>
        </div>

        {/* ─────────────────────────────────────────
            CAROUSEL DE TÉMOIGNAGES
        ───────────────────────────────────────── */}
        <div className="relative max-w-3xl mx-auto">
          {/* Icône quote décorative */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
            <div className="p-3 rounded-full bg-accent/10 border border-accent/20">
              <Quote className="w-6 h-6 text-accent" />
            </div>
          </div>

          {/* Carte témoignage */}
          <div className="relative bg-background-secondary/50 backdrop-blur-sm rounded-2xl border border-border p-8 pt-12 md:p-12 md:pt-16 overflow-hidden">
            {/* Gradient décoratif */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentTestimonial.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="relative"
              >
                {/* Étoiles */}
                <div className="flex justify-center mb-6">
                  <StarRating rating={currentTestimonial.rating} />
                </div>

                {/* Citation */}
                <blockquote className="text-lg md:text-xl text-foreground text-center leading-relaxed mb-8">
                  &ldquo;{currentTestimonial.quote}&rdquo;
                </blockquote>

                {/* Auteur */}
                <div className="text-center">
                  <p className="font-semibold text-foreground">
                    {currentTestimonial.name}
                  </p>
                  <p className="text-sm text-foreground-secondary">
                    {currentTestimonial.role} — {currentTestimonial.company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ─────────────────────────────────────────
              CONTRÔLES DE NAVIGATION
          ───────────────────────────────────────── */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {/* Bouton précédent */}
            <button
              onClick={goToPrevious}
              className="p-2 rounded-full border border-border text-foreground-muted hover:text-foreground hover:border-accent/50 transition-colors"
              aria-label="Témoignage précédent"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Indicateurs */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-accent'
                      : 'bg-foreground-muted/30 hover:bg-foreground-muted/50'
                  }`}
                  aria-label={`Aller au témoignage ${index + 1}`}
                />
              ))}
            </div>

            {/* Bouton suivant */}
            <button
              onClick={goToNext}
              className="p-2 rounded-full border border-border text-foreground-muted hover:text-foreground hover:border-accent/50 transition-colors"
              aria-label="Témoignage suivant"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            NOTE INFORMATIVE
        ───────────────────────────────────────── */}
        <p className="text-center text-sm text-foreground-muted mt-8">
          Ces témoignages représentent des exemples de retours clients.
        </p>
      </Container>
    </Section>
  )
}
