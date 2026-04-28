/**
 * =============================================================================
 * PAGE SERVICES - Présentation des services sans prix
 * =============================================================================
 */

import type { Metadata } from 'next'
import {
  Globe,
  Paintbrush,
  ShoppingCart,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Code2,
  Rocket,
  HeartHandshake,
  MessageSquare,
  ChevronDown,
} from 'lucide-react'
import { Container, Section, Button, Card, Accordion } from '@/components/ui'
import { AnimatedSection, StaggeredList } from '@/components/animations'

/* =============================================================================
   MÉTADONNÉES SEO
   ============================================================================= */

// ISR: Revalide la page toutes les 24 heures (page statique)
export const revalidate = 86400

export const metadata: Metadata = {
  title: 'Services & Tarifs',
  description:
    'Site vitrine à partir de 500€, e-commerce dès 1000€. Création de sites web professionnels livrés en moins d\'une semaine. Devis gratuit et sans engagement.',
}

/* =============================================================================
   DONNÉES
   ============================================================================= */

const services = [
  {
    icon: Globe,
    title: 'Site Vitrine',
    description:
      'Un site professionnel qui présente votre activité, inspire confiance et convertit vos visiteurs en clients.',
    priceNote: 'Livré en moins d\'une semaine',
    features: [
      'Design moderne et personnalisé',
      'Entièrement responsive (mobile, tablette, desktop)',
      'Optimisé pour le référencement (SEO)',
      'Formulaire de contact intégré',
      'Performances optimales',
      'Formation à la gestion du contenu',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'Site E-commerce',
    description:
      'Une boutique en ligne complète pour vendre vos produits et développer votre activité sur internet.',
    priceNote: 'Selon le nombre de produits',
    features: [
      'Catalogue produits illimité',
      'Paiement sécurisé en ligne',
      'Gestion des stocks et commandes',
      'Interface d\'administration intuitive',
      'Intégration des transporteurs',
      'Optimisé pour la conversion',
    ],
  },
  {
    icon: Paintbrush,
    title: 'Refonte de Site',
    description:
      'Modernisez votre site existant pour le rendre plus attractif, performant et efficace commercialement.',
    priceNote: 'Selon l\'ampleur des modifications',
    features: [
      'Audit complet de l\'existant',
      'Nouveau design moderne',
      'Amélioration des performances',
      'Migration du contenu existant',
      'Optimisation de l\'expérience utilisateur',
      'Meilleur référencement',
    ],
  },
]

const process = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Comprendre vos besoins',
    description:
      'Nous échangeons sur votre projet, vos objectifs et vos contraintes pour définir ensemble la meilleure solution.',
  },
  {
    icon: Lightbulb,
    step: '02',
    title: 'Conception fonctionnelle',
    description:
      'Je crée la structure et les fonctionnalités de votre site en m\'appuyant sur votre identité visuelle existante.',
  },
  {
    icon: Code2,
    step: '03',
    title: 'Développement',
    description:
      'Je développe votre site avec les technologies les plus performantes, en accordant une attention particulière à la qualité.',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'Mise en ligne',
    description:
      'Après tests et validations, votre site est mis en ligne. Je vous forme à son utilisation et reste disponible pour le support.',
  },
]

const faqs = [
  {
    question: 'Combien coûte la création d\'un site web ?',
    answer:
      'Mes tarifs sont transparents et adaptés à chaque projet. La moyenne de mes projets se situe entre 250€ et 500€, avec des prix toujours abordables sans montants excessifs. Ces prix incluent le design, le développement, l\'hébergement de la première année et la formation. Contactez-moi pour un devis gratuit et personnalisé.',
  },
  {
    question: 'Quels sont les délais de réalisation ?',
    answer:
      'La plupart de mes projets sont livrés en moins d\'une semaine. Un site vitrine simple peut être prêt en 3-5 jours, un e-commerce en 7-10 jours. Je m\'engage sur des délais précis dès le début de notre collaboration et je les respecte.',
  },
  {
    question: 'Comment se déroule un projet avec vous ?',
    answer:
      'C\'est simple : 1) Premier échange gratuit pour comprendre vos besoins. 2) Je vous envoie un devis détaillé sous 24h. 3) Après validation, je crée votre site et vous montre l\'avancement. 4) Vous validez, je mets en ligne et je vous forme. Vous êtes impliqué à chaque étape.',
  },
  {
    question: 'Combien de révisions sont incluses ?',
    answer:
      'Je propose 2 tours de révisions inclus dans le prix. Cela signifie que vous pouvez demander des modifications après la première version, puis une seconde fois après mes corrections. En pratique, la plupart des clients sont satisfaits dès la première version car je travaille en étroite collaboration avec vous.',
  },
  {
    question: 'Puis-je modifier mon site moi-même après la livraison ?',
    answer:
      'Oui, je vous forme à la gestion du contenu de votre site. Vous pourrez modifier vos textes, images et informations en toute autonomie. Pour les modifications techniques, je reste disponible et réactif.',
  },
  {
    question: 'Le site sera-t-il adapté aux mobiles ?',
    answer:
      'Absolument. Tous mes sites sont conçus "mobile-first", garantissant une expérience parfaite sur smartphones, tablettes et ordinateurs. Plus de 60% des visites viennent du mobile, c\'est donc essentiel.',
  },
  {
    question: 'Que se passe-t-il après la mise en ligne ?',
    answer:
      'Je ne vous abandonne pas ! Le premier mois de maintenance est offert : corrections de bugs, petits ajustements, support technique. Ensuite, je propose un forfait maintenance optionnel (à partir de 30€/mois) ou des interventions ponctuelles.',
  },
  {
    question: 'Travaillez-vous avec des clients partout en France ?',
    answer:
      'Oui, je travaille à distance avec des clients dans toute la France. Les échanges se font par visioconférence, email et téléphone. La distance n\'est jamais un frein à la qualité du travail.',
  },
]

/* =============================================================================
   COMPOSANT PAGE
   ============================================================================= */

export default function ServicesPage() {
  return (
    <>
      {/* ─────────────────────────────────────────
          EN-TÊTE
      ───────────────────────────────────────── */}
      <Section spacing="xl" className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(ellipse 80% 50% at 50% -20%, rgba(249, 115, 22, 0.1), transparent)`,
          }}
        />

        <Container>
          <AnimatedSection className="max-w-3xl">
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              Services & Tarifs
            </span>
            <h1 className="text-display font-bold text-foreground mb-6">
              Des sites pros <span className="text-accent">à prix accessible</span>
            </h1>
            <p className="text-body-lg text-foreground-secondary mb-4">
              Je vous accompagne dans la création ou l&#39;amélioration de votre
              présence en ligne. <strong className="text-foreground">Aucun projet n&#39;a de sommes excessives</strong>,
              avec une moyenne entre 250€ et 500€.
            </p>
            <p className="text-body text-foreground-secondary">
              <strong className="text-foreground">Devis gratuit et sans engagement</strong> —
              discutons de votre projet pour trouver la solution adaptée à votre budget.
            </p>
          </AnimatedSection>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          SERVICES
      ───────────────────────────────────────── */}
      <Section spacing="xl" background="secondary">
        <Container>
          <StaggeredList className="grid lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="h-full flex flex-col relative overflow-hidden">
                {/* Icône */}
                <div className="p-4 rounded-2xl bg-accent/10 text-accent w-fit mb-6">
                  <service.icon size={28} />
                </div>

                {/* Titre et description */}
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-accent mb-3">
                  {service.priceNote}
                </p>
                <p className="text-foreground-secondary text-sm mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 flex-1">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-foreground-secondary"
                    >
                      <CheckCircle2 size={16} className="text-accent mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="pt-6 mt-6 border-t border-border">
                  <Button
                    as="link"
                    href="/contact"
                    variant="outline"
                    className="w-full"
                  >
                    Demander un devis gratuit
                  </Button>
                </div>
              </Card>
            ))}
          </StaggeredList>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          PROCESSUS
      ───────────────────────────────────────── */}
      <Section spacing="xl">
        <Container>
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              Méthodologie
            </span>
            <h2 className="text-heading-1 font-bold text-foreground mb-4">
              Mon processus de travail
            </h2>
            <p className="text-foreground-secondary">
              Un processus clair et transparent pour des projets réussis.
            </p>
          </AnimatedSection>

          {/* Timeline */}
          <div className="relative">
            {/* Ligne verticale (desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

            <StaggeredList className="space-y-12 lg:space-y-0">
              {process.map((step, index) => (
                <div
                  key={step.title}
                  className={`relative lg:flex items-center ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Contenu */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                    <Card className="relative">
                      {/* Numéro de l'étape */}
                      <span className="text-5xl font-bold text-accent/10 absolute -top-2 -left-2">
                        {step.step}
                      </span>

                      <div className="relative z-10">
                        <div className={`p-2 rounded-lg bg-accent/10 text-accent w-fit mb-4 ${index % 2 === 0 ? 'lg:ml-auto' : ''}`}>
                          <step.icon size={20} />
                        </div>

                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-foreground-secondary">
                          {step.description}
                        </p>
                      </div>
                    </Card>
                  </div>

                  {/* Point central (desktop) */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background" />

                  {/* Espace vide */}
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              ))}
            </StaggeredList>
          </div>
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          FAQ
      ───────────────────────────────────────── */}
      <Section spacing="xl" background="secondary">
        <Container size="md">
          <AnimatedSection className="text-center mb-12">
            <span className="text-accent text-sm font-medium tracking-wide uppercase mb-4 block">
              FAQ
            </span>
            <h2 className="text-heading-1 font-bold text-foreground mb-4">
              Questions fréquentes
            </h2>
            <p className="text-foreground-secondary">
              Retrouvez les réponses aux questions les plus courantes.
            </p>
          </AnimatedSection>

          <Accordion items={faqs} />
        </Container>
      </Section>

      {/* ─────────────────────────────────────────
          CTA
      ───────────────────────────────────────── */}
      <Section spacing="xl">
        <Container size="sm">
          <AnimatedSection className="text-center p-12 rounded-3xl bg-gradient-to-br from-background-secondary to-background-tertiary border border-border relative overflow-hidden">
            {/* Gradient décoratif */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background: `radial-gradient(ellipse at center, rgba(249, 115, 22, 0.1), transparent 70%)`,
              }}
            />

            <div className="p-4 rounded-2xl bg-accent/10 w-fit mx-auto mb-6">
              <HeartHandshake size={32} className="text-accent" />
            </div>
            <h2 className="text-heading-2 font-bold text-foreground mb-4">
              Prêt à donner vie à votre projet ?
            </h2>
            <p className="text-foreground-secondary mb-8 max-w-md mx-auto">
              Premier échange gratuit et sans engagement. Discutons de vos
              besoins et trouvons ensemble la meilleure solution.
            </p>
            <Button
              as="link"
              href="/contact"
              variant="primary"
              size="lg"
              rightIcon={<ArrowRight size={18} />}
            >
              Demander un devis gratuit
            </Button>
          </AnimatedSection>
        </Container>
      </Section>
    </>
  )
}
