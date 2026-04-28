'use client'

/**
 * =============================================================================
 * BACKGROUND LAYERS - Orchestration des couches d'arrière-plan
 * =============================================================================
 *
 * Composant wrapper qui assemble les 3 couches de fond dans l'ordre correct :
 * 1. AnimatedMeshBackground (z-30) - Blobs colorés animés
 * 2. GridPattern (z-20) - Grille subtile
 * 3. SpotlightCursor (z-10) - Lumière suivant le curseur
 *
 * Respecte prefers-reduced-motion pour l'accessibilité.
 */

import { AnimatedMeshBackground } from './AnimatedMeshBackground'
import { GridPattern } from './GridPattern'
import { SpotlightCursor } from './SpotlightCursor'

export function BackgroundLayers() {
  return (
    <>
      {/* Couche 1 : Blobs animés (z-30) */}
      <AnimatedMeshBackground />

      {/* Couche 2 : Grille CSS (z-20) */}
      <GridPattern />

      {/* Couche 3 : Spotlight curseur (z-10) */}
      <SpotlightCursor />
    </>
  )
}
