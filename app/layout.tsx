/**
 * =============================================================================
 * ROOT LAYOUT - Layout principal de l'application
 * =============================================================================
 *
 * Ce layout enveloppe toutes les pages du site et fournit :
 * - Configuration des polices (Geist)
 * - Métadonnées globales SEO
 * - Header et Footer
 * - Providers (Toast, etc.)
 */

import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from 'react-hot-toast'
import { Header, Footer } from '@/components/layout'
import { BackgroundLayers } from '@/components/background'
import { ScrollProgress, ScrollToTop, FloatingCTA } from '@/components/ui'
import Script from 'next/script'
import './globals.css'

/* =============================================================================
   MÉTADONNÉES SEO GLOBALES
   ============================================================================= */

export const metadata: Metadata = {
  // Base URL pour les métadonnées
  metadataBase: new URL('https://mael-web.pro'),

  // Titre par défaut et template pour les pages
  title: {
    default: 'MAYBE AGENCY | Sites Web Pro à Prix Abordable',
    template: '%s | MAYBE AGENCY',
  },

  // Description pour les moteurs de recherche
  description:
    'Création de sites web professionnels à prix abordable, livrés en moins d\'une semaine. Artisans, commerçants, indépendants : obtenez un site qui attire des clients sans exploser votre budget.',

  // Mots-clés principaux
  keywords: [
    'création site web pas cher',
    'site vitrine prix',
    'développeur web freelance',
    'site internet artisan',
    'site web PME',
    'création site professionnel',
    'web designer indépendant',
    'France',
  ],

  // Auteur
  authors: [{ name: 'MAYBE AGENCY' }],
  creator: 'MAYBE AGENCY',

  // Configuration des robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Open Graph pour les réseaux sociaux
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'MAYBE AGENCY',
    title: 'MAYBE AGENCY | Créateur Web Indépendant',
    description:
      'Créateur web indépendant spécialisé dans la conception de sites vitrines premium.',
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'MAYBE AGENCY | Créateur Web Indépendant',
    description:
      'Créateur web indépendant spécialisé dans la conception de sites vitrines premium.',
  },

  // Icônes
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

/* =============================================================================
   VIEWPORT
   ============================================================================= */

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
}

/* =============================================================================
   COMPOSANT LAYOUT
   ============================================================================= */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      {/* Google Tag Manager */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-W9DCB476');`,
        }}
      />
      
      <body className="min-h-screen bg-background font-sans antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W9DCB476"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* ─────────────────────────────────────────
            BARRE DE PROGRESSION
        ───────────────────────────────────────── */}
        <ScrollProgress />

        {/* ─────────────────────────────────────────
            COUCHES D'ARRIÈRE-PLAN ANIMÉES
        ───────────────────────────────────────── */}
        <BackgroundLayers />

        {/* ─────────────────────────────────────────
            FOND AVEC TEXTURE
        ───────────────────────────────────────── */}
        <div className="fixed inset-0 -z-10 noise-overlay" />

        {/* ─────────────────────────────────────────
            GRADIENT DE FOND (Hero)
        ───────────────────────────────────────── */}
        <div
          className="fixed inset-0 -z-10 gradient-hero opacity-50"
          aria-hidden="true"
        />

        {/* ─────────────────────────────────────────
            CONTENU PRINCIPAL
        ───────────────────────────────────────── */}
        <div className="relative flex min-h-screen flex-col">
          {/* Header de navigation */}
          <Header />

          {/* Contenu des pages */}
          <main className="flex-1 pt-20 md:pt-24">
            {children}
          </main>

          {/* Footer */}
          <Footer />
        </div>

        {/* ─────────────────────────────────────────
            BOUTON SCROLL TO TOP
        ───────────────────────────────────────── */}
        <ScrollToTop />

        {/* ─────────────────────────────────────────
            CTA FLOTTANT (Devis gratuit)
        ───────────────────────────────────────── */}
        <FloatingCTA />

        {/* ─────────────────────────────────────────
            NOTIFICATIONS TOAST
        ───────────────────────────────────────── */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#18181b',
              color: '#fafafa',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '12px',
            },
            success: {
              iconTheme: {
                primary: '#f97316',
                secondary: '#fafafa',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fafafa',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
