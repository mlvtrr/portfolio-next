/**
 * =============================================================================
 * PAGE À PROPOS - Présentation personnelle de Mael.dev
 * =============================================================================
 */

import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Heart,
  Target,
  Users,
  Sparkles,
  Shield,
  ArrowRight,
  Code2,
} from 'lucide-react'
import { Container, Section, Button, Card } from '@/components/ui'
import { AnimatedSection, StaggeredList } from '@/components/animations'

/* =============================================================================
   MÉTADONNÉES SEO
   ============================================================================= */

// ISR: Revalide la page toutes les 24 heures (page statique)
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'À propos',
  description:
    'Mael, 17 ans et 5 ans d\'expérience en création web. Je rends le web accessible aux artisans et PME avec des sites pros à partir de 500€. Découvrez mon parcours.',
}

/* =============================================================================
   DONNÉES
   ============================================================================= */

const values = [
  {
    icon: Users,
    title: 'Accessibilité',
    description:
      'Des solutions web abordables pour les entreprises locales qui méritent une présence en ligne professionnelle sans se ruiner.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description:
      'Chaque projet est une opportunité de créer quelque chose d\'unique. Ma motivation va au-delà du simple aspect financier.',
  },
  {
    icon: Shield,
    title: 'Professionnalisme',
    description:
      'Malgré mon jeune âge, j\'apporte une approche rigoureuse et professionnelle à chaque projet que j\'entreprends.',
  },
  {
    icon: Sparkles,
    title: 'Qualité',
    description:
      'Je ne fais aucun compromis sur la qualité. Chaque site est conçu avec soin pour offrir la meilleure expérience possible.',
  },
  {
    icon: Target,
    title: 'Résultats',
    description:
      'Mon objectif est de vous aider à attirer plus de clients et à professionnaliser votre image de marque en ligne.',
  },
]

const highlights = [
  { value: '5+', label: 'Années d\'expérience' },
  { value: '15+', label: 'Projets livrés' },
  { value: '100%', label: 'Clients satisfaits' },
  { value: '4.9/5', label: 'Note moyenne' },
]

/* =============================================================================
   COMPOSANT PAGE
   ============================================================================= */

export default function AboutPage() {
  return (
    <>
      {/* ─────────────────────────────────────────
          HERO SECTION
      ───────────────────────────────────────── */}
      <Section spacing="xl" className="relative overflow-hidden">
        {/* Gradient de fond */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249, 115, 22, 0.1), transparent)`,
          }}
        />

        <Container>
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Texte */}
            <AnimatedSection animation="slideInLeft">
              <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
                À propos
              </span>
              <h1 className="text-display font-bold text-foreground mb-6">
                Qui est <span className="text-accent">MAYBE AGENCY</span> ?
              </h1>
              <div className="space-y-4 text-foreground-secondary text-body-lg">
                <p>
                  Je suis Mael, <strong className="text-foreground">17 ans</strong> et passionné de développement web
                  depuis l&apos;âge de 12 ans. Ce qui a commencé comme un hobby est devenu
                  une véritable expertise : <strong className="text-foreground">5 ans d&apos;expérience</strong> et
                  plus de <strong className="text-foreground">15 projets livrés</strong>.
                </p>
                <p>
                  <strong className="text-foreground">Mon constat :</strong> trop d&apos;artisans, commerçants et
                  indépendants n&apos;ont pas de site web ou ont un site vieillissant, parce que
                  les agences facturent des prix exorbitants (3000€, 5000€ voire plus).
                </p>
                <p>
                  <strong className="text-foreground">Ma mission :</strong> rendre le web accessible.
                  Je propose des sites professionnels <strong className="text-foreground">à prix abordable</strong>,
                  livrés en moins d&apos;une semaine. Pas de surprise, pas de jargon technique,
                  juste un site qui vous ressemble et qui attire des clients.
                </p>
                <p>
                  <strong className="text-foreground">Pourquoi me faire confiance ?</strong> Mon jeune âge
                  est un atout : je suis réactif, à jour sur les dernières technologies,
                  et je mets un point d&apos;honneur à satisfaire chaque client pour construire
                  ma réputation. Votre réussite est ma meilleure publicité.
                </p>
              </div>
            </AnimatedSection>

            {/* Image / Illustration - Glassmorphism Premium */}
            <AnimatedSection animation="slideInRight">
              <div className="relative">
                {/* Cercles décoratifs animés en arrière-plan */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />

                {/* Carte glassmorphism principale */}
                <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden">
                  {/* Fond avec gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-background-secondary/80 via-background-tertiary/60 to-background-secondary/80 backdrop-blur-xl" />

                  {/* Bordure glassmorphism */}
                  <div className="absolute inset-0 rounded-2xl border border-white/10" />

                  {/* Reflet lumineux en haut */}
                  <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent" />

                  {/* Contenu */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8">
                    {/* Avatar avec logo */}
                    <div className="relative mb-6">
                      {/* Cercle de glow */}
                      <div className="absolute inset-0 bg-accent/30 rounded-full blur-xl scale-150" />
                      {/* Avatar principal */}
                      <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-accent to-orange-600 flex items-center justify-center shadow-2xl shadow-accent/30">
                        <Image 
                          src="https://i.ibb.co/0R0HQGnW/maybe.png" 
                          alt="MAYBE AGENCY Logo" 
                          width={64}
                          height={64}
                          className="w-16 h-16 rounded-full"
                        />
                      </div>
                      {/* Badge "disponible" */}
                      <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-green-500 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg">
                        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        Disponible
                      </div>
                    </div>

                    {/* Nom et titre */}
                    <h3 className="text-xl font-bold text-foreground mb-1">MAYBE AGENCY</h3>
                    <p className="text-foreground-secondary mb-6 text-sm">Créateur Web Professionnel</p>

                    {/* Tags de compétences */}
                    <div className="flex flex-wrap justify-center gap-2">
                      {['Next.js', 'React', 'UI/UX'].map((tag) => (
                        <span key={tag} className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-foreground-secondary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Éléments décoratifs flottants */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-accent/10 border border-accent/20 backdrop-blur-sm flex items-center justify-center">
                  <Code2 size={32} className="text-accent" />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          CHIFFRES CLÉS
      ───────────────────────────────────────── */}
      <Section spacing="lg" background="secondary">
        <Container>
          <StaggeredList className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {highlights.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground-muted">{stat.label}</div>
              </div>
            ))}
          </StaggeredList>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          MES VALEURS
      ───────────────────────────────────────── */}
      <Section spacing="xl">
        <Container>
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              Philosophie
            </span>
            <h2 className="text-heading-1 font-bold text-foreground mb-4">
              Mes valeurs
            </h2>
            <p className="text-foreground-secondary">
              Ce qui guide mon travail et ma relation avec mes clients.
            </p>
          </AnimatedSection>

          <StaggeredList className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <Card key={value.title} variant="interactive">
                <div className="p-3 rounded-xl bg-accent/10 text-accent w-fit mb-4">
                  <value.icon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-foreground-secondary">
                  {value.description}
                </p>
              </Card>
            ))}
          </StaggeredList>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          TECHNOLOGIES
      ───────────────────────────────────────── */}
      <Section spacing="xl" background="secondary">
        <Container>
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              Stack Technique
            </span>
            <h2 className="text-heading-1 font-bold text-foreground mb-4">
              Technologies maîtrisées
            </h2>
            <p className="text-foreground-secondary">
              J&apos;utilise les technologies les plus modernes pour créer des sites performants et maintenables.
            </p>
          </AnimatedSection>

          <StaggeredList className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'Next.js', color: '#000000' },
              { name: 'React', color: '#61DAFB' },
              { name: 'TypeScript', color: '#3178C6' },
              { name: 'TailwindCSS', color: '#06B6D4' },
              { name: 'Framer Motion', color: '#FF0055' },
              { name: 'Node.js', color: '#339933' },
              { name: 'Vercel', color: '#000000' },
              { name: 'Figma', color: '#F24E1E' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="group px-6 py-3 rounded-xl bg-background-secondary/50 border border-border hover:border-accent/50 transition-all duration-300 cursor-default"
              >
                <span className="text-foreground-secondary group-hover:text-foreground transition-colors font-medium">
                  {tech.name}
                </span>
              </div>
            ))}
          </StaggeredList>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          CTA
      ───────────────────────────────────────── */}
      <Section spacing="xl">
        <Container size="sm">
          <AnimatedSection className="text-center">
            <h2 className="text-heading-1 font-bold text-foreground mb-4">
              Prêt à transformer votre présence en ligne ?
            </h2>
            <p className="text-foreground-secondary mb-8 max-w-md mx-auto">
              Discutons de votre projet et voyons ensemble comment je peux
              vous aider à vous démarquer.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                as="link"
                href="/contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
              >
                Me contacter
              </Button>
              <Button as="link" href="/services" variant="outline" size="lg">
                Découvrir mes services
              </Button>
            </div>
          </AnimatedSection>
        </Container>
      </Section>
    </>
  )
}
