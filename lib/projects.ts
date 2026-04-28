/**
 * =============================================================================
 * PROJECTS LIB - Gestion des projets depuis fichiers Markdown
 * =============================================================================
 * 
 * Lecture des fichiers Markdown depuis content/projects/
 * Pas de base de données, pas d'admin
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export interface Project {
  id: string
  slug: string
  title: string
  short_description: string
  detailed_description: string
  published: boolean
  date: string
  created_at?: string
  updated_at?: string
  image?: string
  main_image_url?: string
  client?: string
  technologies?: string[]
  category?: string
  content: string
  gallery_images?: string[]
  site_url?: string
  display_order?: number
  is_featured?: boolean
  year?: string
  objective?: string
  result?: string
}

const projectsDirectory = path.join(process.cwd(), 'content/projects')

/**
 * Récupère tous les projets publiés
 */
export async function getPublishedProjects(): Promise<Project[]> {
  try {
    // Vérifier si le dossier existe
    if (!fs.existsSync(projectsDirectory)) {
      return []
    }

    const fileNames = fs.readdirSync(projectsDirectory)
    const allProjectsData = fileNames
      .filter(name => name.endsWith('.md'))
      .map(fileName => {
        // Lire le fichier
        const fullPath = path.join(projectsDirectory, fileName)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        
        // Parser le frontmatter et le contenu
        const { data, content } = matter(fileContents)
        
        return {
          id: data.slug || fileName.replace(/\.md$/, ''),
          slug: data.slug || fileName.replace(/\.md$/, ''),
          title: data.title || 'Sans titre',
          short_description: data.short_description || '',
          detailed_description: data.detailed_description || '',
          published: data.published !== false, // true par défaut
          date: data.date || new Date().toISOString().split('T')[0],
          created_at: data.date || new Date().toISOString().split('T')[0],
          updated_at: data.date || new Date().toISOString().split('T')[0],
          image: data.image,
          main_image_url: data.image,
          client: data.client,
          technologies: data.technologies || [],
          category: data.category || 'Site Vitrine',
          content,
          gallery_images: data.gallery_images || [],
          site_url: data.site_url,
          display_order: data.display_order || 0,
          is_featured: data.is_featured || false,
          year: data.year || new Date().getFullYear().toString(),
          objective: data.objective,
          result: data.result
        } as Project
      })
      .filter(project => project.published) // Uniquement les projets publiés
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // Plus récents d'abord

    return allProjectsData
  } catch (error) {
    console.error('Erreur lors de la lecture des projets:', error)
    return []
  }
}

/**
 * Récupère un projet par son slug
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const fullPath = path.join(projectsDirectory, `${slug}.md`)
    
    if (!fs.existsSync(fullPath)) {
      return null
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    
    return {
      slug,
      title: data.title || 'Sans titre',
      published: data.published !== false,
      date: data.date || new Date().toISOString().split('T')[0],
      image: data.image,
      client: data.client,
      technologies: data.technologies || [],
      category: data.category,
      content
    } as Project
  } catch (error) {
    console.error(`Erreur lors de la lecture du projet ${slug}:`, error)
    return null
  }
}

/**
 * Récupère tous les slugs de projets (pour le sitemap)
 */
export async function getAllProjectSlugs(): Promise<string[]> {
  try {
    if (!fs.existsSync(projectsDirectory)) {
      return []
    }

    const fileNames = fs.readdirSync(projectsDirectory)
    return fileNames
      .filter(name => name.endsWith('.md'))
      .map(name => {
        const fullPath = path.join(projectsDirectory, name)
        const fileContents = fs.readFileSync(fullPath, 'utf8')
        const { data } = matter(fileContents)
        
        // Uniquement les projets publiés
        if (data.published === false) {
          return null
        }
        
        return data.slug || name.replace(/\.md$/, '')
      })
      .filter(Boolean) as string[]
  } catch (error) {
    console.error('Erreur lors de la lecture des slugs:', error)
    return []
  }
}
