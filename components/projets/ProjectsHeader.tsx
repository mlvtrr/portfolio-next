/**
 * =============================================================================
 * PROJECTS HEADER - En-tête avec statistiques
 * =============================================================================
 *
 * Affiche le titre de la page et les statistiques
 * des projets avec animations.
 */

'use client'

import { motion } from 'framer-motion'
import { Briefcase, TrendingUp, Users, Star } from 'lucide-react'
import { Container } from '@/components/ui'

/* =============================================================================
   COMPOSANT PRINCIPAL
   ============================================================================= */

interface ProjectsHeaderProps {
  totalProjects: number
}

export function ProjectsHeader({ totalProjects }: ProjectsHeaderProps) {
  const stats = [
    {
      icon: Briefcase,
      value: totalProjects.toString(),
      label: 'Projets livrés',
    },
    {
      icon: Users,
      value: '15+',
      label: 'Clients satisfaits',
    },
    {
      icon: Star,
      value: '4.9',
      label: 'Note moyenne',
    },
    {
      icon: TrendingUp,
      value: '98%',
      label: 'Satisfaction',
    },
  ]

  return (
    <div className="text-center mb-12">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
      >
        <Briefcase className="w-4 h-4" />
        Portfolio Complet
      </motion.div>

      {/* Titre principal */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-display-lg font-bold text-foreground mb-4"
      >
        Mes Réalisations Web
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-body-lg text-foreground-secondary max-w-3xl mx-auto mb-12"
      >
        Découvrez l&apos;ensemble de mes projets web : sites vitrines modernes, 
        applications e-commerce performantes et solutions digitales sur-mesure. 
        Chaque réalisation représente un défi technique et créatif unique.
      </motion.p>

      {/* Statistiques */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
            className="text-center"
          >
            {/* Icône */}
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 mb-3">
              <stat.icon className="w-6 h-6 text-accent" />
            </div>
            
            {/* Valeur */}
            <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
              {stat.value}
            </div>
            
            {/* Label */}
            <div className="text-sm text-foreground-muted">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
