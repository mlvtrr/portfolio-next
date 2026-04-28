/**
 * PAGE PROJETS - Liste des projets depuis fichiers Markdown
 */

import { Suspense } from 'react'
import { ProjectsGrid, ProjectsFilters, ProjectsHeader, Skeleton } from '@/components/projets'
import { Container, Section } from '@/components/ui'
import { getPublishedProjects } from '@/lib/projects'

export const metadata = {
  title: 'Mes Réalisations',
  description: 'Découvrez mes créations : sites vitrines, e-commerce, applications web.',
  openGraph: {
    title: 'Mes Réalisations | Mael Web',
    description: 'Portfolio de sites web professionnels réalisés pour des artisans et PME',
  },
}

export default async function ProjectsPage() {
  const projects = await getPublishedProjects()

  return (
    <main>
      <Section spacing="lg">
        <Container>
          <ProjectsHeader totalProjects={projects.length} />
          <ProjectsFilters />
          <Suspense fallback={<Skeleton />}>
            <ProjectsGrid projects={projects} />
          </Suspense>
        </Container>
      </Section>
    </main>
  )
}
