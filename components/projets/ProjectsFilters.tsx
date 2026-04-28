/**
 * =============================================================================
 * PROJECTS FILTERS - Filtres de recherche et catégorie
 * =============================================================================
 *
 * Composant de filtrage avec recherche par mots-clés
 * et filtres par catégorie avec animations.
 */

'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, X } from 'lucide-react'
import { Badge, Button } from '@/components/ui'
import type { ProjectCategory } from '@/lib/types'

/* =============================================================================
   COMPOSANT PRINCIPAL
   ============================================================================= */

interface ProjectsFiltersProps {
  onFilterChange?: (filters: ProjectFilters) => void
}

interface ProjectFilters {
  search: string
  category: ProjectCategory | 'all'
}

const categories: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'Tous les projets' },
  { value: 'Site Vitrine', label: 'Sites Vitrines' },
  { value: 'E-commerce', label: 'E-commerce' },
  { value: 'Application Web', label: 'Applications' },
  { value: 'Branding', label: 'Branding' },
  { value: 'Autre', label: 'Autres' },
]

export function ProjectsFilters({ onFilterChange }: ProjectsFiltersProps) {
  const [filters, setFilters] = useState<ProjectFilters>({
    search: '',
    category: 'all',
  })
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    onFilterChange?.(filters)
  }, [filters, onFilterChange])

  const handleSearchChange = (value: string) => {
    setFilters(prev => ({ ...prev, search: value }))
  }

  const handleCategoryChange = (category: ProjectCategory | 'all') => {
    setFilters(prev => ({ ...prev, category }))
  }

  const clearFilters = () => {
    setFilters({ search: '', category: 'all' })
  }

  const activeFiltersCount = [
    filters.search.trim(),
    filters.category !== 'all' ? filters.category : null,
  ].filter(Boolean).length

  return (
    <div className="mb-8">
      {/* Barre de recherche */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-muted w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={filters.search}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-background-secondary/50 border border-border rounded-xl text-foreground placeholder:text-foreground-muted focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20 transition-all"
          />
        </div>
        
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2"
        >
          <Filter size={18} />
          Filtres
          {activeFiltersCount > 0 && (
            <Badge variant="accent" className="ml-1">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>

        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            onClick={clearFilters}
            className="flex items-center gap-2"
          >
            <X size={18} />
            Effacer
          </Button>
        )}
      </div>

      {/* Filtres déroulants */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-background-secondary/30 backdrop-blur-sm rounded-xl border border-border p-4"
          >
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => handleCategoryChange(category.value)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    filters.category === category.value
                      ? 'bg-accent text-white'
                      : 'bg-background-tertiary text-foreground-secondary hover:bg-background-secondary hover:text-foreground'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
