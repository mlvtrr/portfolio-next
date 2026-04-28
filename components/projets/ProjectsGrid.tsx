/**
 * =============================================================================
 * PROJECTS GRID - Grille des projets
 * =============================================================================
 */

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import type { Project } from '@/lib/types'
import { getCategoryLabel } from '@/lib/utils'

/* =============================================================================
   CARTE PROJET
   ============================================================================= */

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative rounded-2xl bg-background-secondary/50 border border-border overflow-hidden hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]">
      {/* Image du projet */}
      <Link href={`/projets/${project.slug}`} className="block">
        <div className="aspect-[16/10] relative overflow-hidden bg-background-tertiary">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : project.site_url ? (
            /* Aperçu iframe du site */
            <div className="absolute inset-0 overflow-hidden">
              <iframe
                src={project.site_url}
                className="w-[200%] h-[200%] origin-top-left scale-50 pointer-events-none"
                title={`Aperçu de ${project.title}`}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-foreground-muted">
              <span className="text-4xl font-bold opacity-20">
                {project.title.charAt(0)}
              </span>
            </div>
          )}

          {/* Badge catégorie */}
          <div className="absolute top-4 left-4">
            <Badge variant="accent">{getCategoryLabel(project.category)}</Badge>
          </div>

          {/* Icône flèche */}
          <div className="absolute bottom-4 right-4">
            <div className="p-2 rounded-full bg-accent text-white group-hover:scale-110 transition-transform">
              <ArrowUpRight size={16} />
            </div>
          </div>
        </div>
      </Link>

      {/* Contenu */}
      <div className="p-6">
        <Link href={`/projets/${project.slug}`}>
          <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
        </Link>
        <p className="text-sm text-foreground-secondary line-clamp-2 mb-4">
          {project.short_description}
        </p>

        {/* Technologies */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 rounded-md bg-background-tertiary text-foreground-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Lien vers le site */}
        {project.site_url && (
          <a
            href={project.site_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-accent hover:text-accent-light transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={14} />
            Visiter le site
          </a>
        )}
      </div>
    </div>
  )
}

/* =============================================================================
   GRILLE PRINCIPALE
   ============================================================================= */

interface ProjectsGridProps {
  projects: Project[]
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  if (projects.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 mb-6">
          <ExternalLink className="w-10 h-10 text-accent" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-4">
          Aucun projet pour le moment
        </h3>
        <p className="text-foreground-secondary max-w-md mx-auto">
          Les projets sont en cours de préparation. Revenez bientôt pour découvrir mes réalisations !
        </p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

/* =============================================================================
   SKELETON LOADING
   ============================================================================= */

export function Skeleton() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="animate-pulse">
          <div className="rounded-2xl bg-background-secondary/50 border border-border overflow-hidden">
            <div className="aspect-[16/10] bg-background-tertiary" />
            <div className="p-6">
              <div className="h-6 bg-background-tertiary rounded mb-2" />
              <div className="h-4 bg-background-tertiary rounded mb-4 w-3/4" />
              <div className="flex gap-2">
                <div className="h-6 bg-background-tertiary rounded w-16" />
                <div className="h-6 bg-background-tertiary rounded w-20" />
                <div className="h-6 bg-background-tertiary rounded w-16" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
