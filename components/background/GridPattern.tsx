'use client'

/**
 * =============================================================================
 * GRID PATTERN - Grille CSS subtile
 * =============================================================================
 *
 * Grille décorative créée avec des gradients CSS croisés.
 * Utilise un mask radial pour un fade elliptique du centre vers les bords.
 *
 * - backgroundSize: 64px x 64px
 * - Couleur: rgba(255, 255, 255, 0.02)
 * - Mask: ellipse fade du centre vers les bords
 */

export function GridPattern() {
  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: -20,
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse 80% 50% at 50% 50%, black 40%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 50% at 50% 50%, black 40%, transparent 80%)',
      }}
      aria-hidden="true"
    />
  )
}
