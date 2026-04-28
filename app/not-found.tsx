/**
 * =============================================================================
 * NOT FOUND - Page 404
 * =============================================================================
 */

import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'
import { Container, Button } from '@/components/ui'

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center">
      <Container size="sm">
        <div className="text-center">
          {/* Code d'erreur stylisé */}
          <div className="relative mb-8">
            <span className="text-[10rem] font-bold text-foreground/5 leading-none">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-bold text-accent">404</span>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Page introuvable
          </h1>
          <p className="text-foreground-secondary mb-8 max-w-md mx-auto">
            Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              as="link"
              href="/"
              variant="primary"
              leftIcon={<Home size={18} />}
            >
              Retour à l&apos;accueil
            </Button>
            <Button
              as="link"
              href="/contact"
              variant="outline"
            >
              Me contacter
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
