import type { Config } from 'tailwindcss'

/**
 * Configuration Tailwind CSS pour Mael.Dev Portfolio
 *
 * Design System :
 * - Palette sombre avec orange comme accent
 * - Police Geist (sans-serif moderne)
 * - Échelle d'espacement basée sur 8px
 * - Animations personnalisées (fadeIn, slideUp, glow)
 * - Utilitaires glassmorphism
 */
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      /**
       * Palette de couleurs personnalisée
       * - Fond principal : zinc-950 (#09090b)
       * - Fond secondaire : zinc-900 (#18181b)
       * - Accent : orange-500 (#f97316)
       * - Texte : fafafa (primaire), a1a1aa (secondaire)
       */
      colors: {
        // Couleurs de fond
        background: {
          DEFAULT: '#09090b',
          secondary: '#18181b',
          tertiary: '#27272a',
        },
        // Couleur d'accent (orange)
        accent: {
          DEFAULT: '#f97316',
          light: '#fb923c',
          dark: '#ea580c',
          muted: 'rgba(249, 115, 22, 0.1)',
        },
        // Couleurs de texte
        foreground: {
          DEFAULT: '#fafafa',
          secondary: '#a1a1aa',
          muted: '#71717a',
        },
        // Bordures
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(255, 255, 255, 0.15)',
          accent: 'rgba(249, 115, 22, 0.3)',
        },
      },

      /**
       * Typographie
       * Police Geist de Vercel - moderne et lisible
       */
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },

      /**
       * Échelle de taille de police personnalisée
       * pour une meilleure hiérarchie typographique
       */
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'display': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading-1': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-2': ['1.875rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],
        'heading-3': ['1.5rem', { lineHeight: '1.3' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4' }],
      },

      /**
       * Espacement basé sur une grille de 8px
       * pour une cohérence visuelle
       */
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
      },

      /**
       * Border radius
       */
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      /**
       * Animations personnalisées
       */
      keyframes: {
        // Fade in simple
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        // Slide up avec fade
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Slide in de la droite
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        // Effet de glow pulsant
        glow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        // Scale subtle pour hover
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Shimmer effect pour loading
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        // Border spin pour effets de bordure animée
        'border-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        // Glow pulse pour boutons et éléments interactifs
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(249, 115, 22, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(249, 115, 22, 0.6)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'glow': 'glow 2s ease-in-out infinite',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'border-spin': 'border-spin 3s linear infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
      },

      /**
       * Délais d'animation pour les effets séquentiels
       */
      transitionDelay: {
        '100': '100ms',
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms',
      },

      /**
       * Backdrop blur pour glassmorphism
       */
      backdropBlur: {
        xs: '2px',
      },

      /**
       * Box shadows personnalisées
       */
      boxShadow: {
        'glow-sm': '0 0 20px -5px rgba(249, 115, 22, 0.3)',
        'glow': '0 0 40px -10px rgba(249, 115, 22, 0.4)',
        'glow-lg': '0 0 60px -15px rgba(249, 115, 22, 0.5)',
        'inner-glow': 'inset 0 0 20px rgba(249, 115, 22, 0.1)',
      },

      /**
       * Background images pour gradients
       */
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-radial-to-t': 'radial-gradient(ellipse at bottom, var(--tw-gradient-stops))',
        'gradient-radial-to-b': 'radial-gradient(ellipse at top, var(--tw-gradient-stops))',
        'noise': 'url("/noise.svg")',
      },
    },
  },
  plugins: [],
}

export default config
