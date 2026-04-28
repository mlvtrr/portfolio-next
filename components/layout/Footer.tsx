/**
 * =============================================================================
 * FOOTER - Pied de page du site
 * =============================================================================
 *
 * Footer avec :
 * - Logo et tagline
 * - Liens de navigation
 * - Réseaux sociaux
 * - Copyright
 */

import Link from 'next/link'
import Image from 'next/image'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui'
import { NAV_LINKS } from '@/lib/types'

/* =============================================================================
   DONNÉES
   ============================================================================= */

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/maeldev',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/maeldev',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:contact@maybe-agency.site',
    icon: Mail,
  },
]

/* =============================================================================
   COMPOSANT PRINCIPAL
   ============================================================================= */

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background-secondary/30">
      <Container>
        {/* ─────────────────────────────────────────
            CONTENU PRINCIPAL
        ───────────────────────────────────────── */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* ─────────────────────────────────────────
                COLONNE GAUCHE - Logo & Description
            ───────────────────────────────────────── */}
            <div className="md:col-span-5 space-y-4">
              {/* Logo */}
              <Link href="/" className="inline-flex items-center gap-2 group">
                <Image 
                  src="https://i.ibb.co/0R0HQGnW/maybe.png" 
                  alt="MAYBE AGENCY Logo" 
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded group-hover:scale-110 transition-transform"
                />
                <span className="text-lg font-semibold text-foreground">
                  MAYBE<span className="text-accent"> AGENCY</span>
                </span>
              </Link>

              {/* Tagline */}
              <p className="text-foreground-secondary text-sm max-w-xs">
                Créateur web indépendant. Je conçois des sites qui convertissent
                et qui vous démarquent de la concurrence.
              </p>

              {/* Réseaux sociaux */}
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-foreground-secondary hover:text-foreground hover:bg-background-secondary transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* ─────────────────────────────────────────
                COLONNE CENTRE - Navigation
            ───────────────────────────────────────── */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Navigation
              </h4>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-foreground-secondary hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ─────────────────────────────────────────
                COLONNE DROITE - Contact rapide
            ───────────────────────────────────────── */}
            <div className="md:col-span-4">
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Un projet en tête ?
              </h4>
              <p className="text-sm text-foreground-secondary mb-4">
                Discutons de votre projet et voyons comment je peux vous aider
                à atteindre vos objectifs.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-light transition-colors group"
              >
                Démarrer un projet
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────
            BARRE DE COPYRIGHT
        ───────────────────────────────────────── */}
        <div className="py-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground-muted">
            © {currentYear} MAYBE AGENCY. Tous droits réservés.
          </p>

          <div className="flex items-center gap-4 text-sm text-foreground-muted">
            <Link
              href="/mentions-legales"
              className="hover:text-foreground transition-colors"
            >
              Mentions légales
            </Link>
            <span className="w-1 h-1 rounded-full bg-foreground-muted" />
            <Link
              href="/confidentialite"
              className="hover:text-foreground transition-colors"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  )
}
