/**
 * PAGE DÉTAIL PROJET - Affiche un projet depuis fichier Markdown
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink, Calendar, User, Layers, Globe } from 'lucide-react'
import { Container, Section, Badge, Button } from '@/components/ui'
import { getProjectBySlug, getAllProjectSlugs } from '@/lib/projects'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    return { title: 'Projet non trouvé' }
  }

  return {
    title: project.title,
    description: project.short_description || `Projet ${project.title}`,
    openGraph: {
      title: project.title,
      description: project.short_description || `Projet ${project.title}`,
      images: project.image ? [project.image] : undefined,
    },
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <>
      {/* HERO SECTION */}
      <Section spacing="lg" className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />

        <Container>
          {/* Bouton retour */}
          <Link
            href="/projets"
            className="inline-flex items-center gap-2 text-foreground-secondary hover:text-accent transition-colors mb-8 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Retour aux projets</span>
          </Link>

          {/* Header avec badge et titre */}
          <div className="mb-8">
            {project.category && (
              <Badge variant="accent" className="mb-4">
                {project.category}
              </Badge>
            )}

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              {project.title}
            </h1>

            {project.short_description && (
              <p className="text-xl text-foreground-secondary max-w-2xl">
                {project.short_description}
              </p>
            )}
          </div>

          {/* Métriques en ligne */}
          <div className="flex flex-wrap gap-6 mb-8">
            {project.date && (
              <div className="flex items-center gap-2 text-foreground-secondary">
                <Calendar size={18} className="text-accent" />
                <span>{new Date(project.date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })}</span>
              </div>
            )}
            {project.client && (
              <div className="flex items-center gap-2 text-foreground-secondary">
                <User size={18} className="text-accent" />
                <span>{project.client}</span>
              </div>
            )}
            {project.category && (
              <div className="flex items-center gap-2 text-foreground-secondary">
                <Layers size={18} className="text-accent" />
                <span>{project.category}</span>
              </div>
            )}
          </div>

          {/* Bouton CTA principal */}
          {project.site_url && (
            <div className="flex flex-wrap gap-4">
              <a
                href={project.site_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-accent-light hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-all duration-300 group"
              >
                <Globe size={20} />
                <span>Voir le site en ligne</span>
                <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          )}
        </Container>
      </Section>

      {/* APERÇU DU SITE */}
      {project.site_url && (
        <Section spacing="lg" background="secondary">
          <Container>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Aperçu du site</h2>
              <p className="text-foreground-secondary">Visualisation en direct du projet</p>
            </div>

            {/* Browser mockup */}
            <div className="rounded-2xl overflow-hidden border border-border shadow-2xl bg-background">
              {/* Browser toolbar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-background-secondary border-b border-border">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-background border border-border text-sm text-foreground-secondary">
                    <Globe size={14} />
                    <span className="truncate">{project.site_url}</span>
                  </div>
                </div>
                <a
                  href={project.site_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-background rounded-lg transition-colors"
                  title="Ouvrir dans un nouvel onglet"
                >
                  <ExternalLink size={16} className="text-foreground-secondary" />
                </a>
              </div>

              {/* Iframe */}
              <div className="aspect-[16/10] bg-white">
                <iframe
                  src={project.site_url}
                  className="w-full h-full border-0"
                  title={`Aperçu de ${project.title}`}
                  loading="lazy"
                />
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* TECHNOLOGIES */}
      {project.technologies && project.technologies.length > 0 && (
        <Section spacing="md">
          <Container>
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <h3 className="text-lg font-semibold text-foreground whitespace-nowrap">
                Technologies utilisées
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-background-secondary border border-border text-sm font-medium text-foreground hover:border-accent/50 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* CONTENU MARKDOWN */}
      {project.content && (
        <Section spacing="lg" background="secondary">
          <Container size="md">
            <div className="prose prose-invert prose-lg max-w-none">
              {project.content.split('\n').map((line, i) => {
                if (line.startsWith('## ')) {
                  return (
                    <h2 key={i} className="text-2xl font-bold text-foreground mt-12 mb-4 flex items-center gap-3">
                      <span className="w-1 h-8 bg-accent rounded-full" />
                      {line.replace('## ', '')}
                    </h2>
                  )
                }
                if (line.startsWith('- ')) {
                  const content = line.replace('- ', '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
                  return (
                    <li
                      key={i}
                      className="ml-6 text-foreground-secondary mb-2 list-none relative before:content-[''] before:absolute before:-left-4 before:top-2.5 before:w-2 before:h-2 before:bg-accent before:rounded-full"
                      dangerouslySetInnerHTML={{ __html: content }}
                    />
                  )
                }
                if (line.trim() && !line.startsWith('---') && !line.startsWith('*')) {
                  return (
                    <p key={i} className="text-foreground-secondary mb-4 leading-relaxed">
                      {line}
                    </p>
                  )
                }
                return null
              })}
            </div>
          </Container>
        </Section>
      )}

      {/* CTA */}
      <Section spacing="lg">
        <Container size="sm">
          <div className="text-center p-12 rounded-3xl bg-gradient-to-br from-accent/10 via-background-secondary to-background-secondary border border-border">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Un projet similaire en tête ?
            </h2>
            <p className="text-foreground-secondary mb-8 max-w-md mx-auto">
              Discutons de vos besoins et créons ensemble votre présence web idéale.
            </p>
            <Button
              as="link"
              href="/contact"
              variant="primary"
              size="lg"
            >
              Démarrer un projet
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
