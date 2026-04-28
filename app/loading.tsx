/**
 * =============================================================================
 * LOADING - Écran de chargement global
 * =============================================================================
 */

import { Container } from '@/components/ui'

export default function Loading() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <Container size="sm">
        <div className="text-center">
          {/* Spinner animé */}
          <div className="relative w-16 h-16 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-border" />
            <div className="absolute inset-0 rounded-full border-2 border-accent border-t-transparent animate-spin" />
          </div>

          {/* Texte */}
          <p className="text-foreground-secondary">Chargement...</p>
        </div>
      </Container>
    </div>
  )
}
