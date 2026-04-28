'use client'

/**
 * =============================================================================
 * ANIMATED MESH BACKGROUND - Fond avec blobs animés
 * =============================================================================
 *
 * 3 blobs colorés animés indépendamment pour créer un effet de profondeur
 * organique et vivant. GPU-accelerated pour 60fps constant.
 *
 * - Blob 1 (orange) : 800px, opacity 0.08, animation 20s
 * - Blob 2 (bleu) : 700px, opacity 0.06, animation 25s
 * - Blob 3 (violet) : 600px, opacity 0.05, animation 22s
 */

import { motion } from 'framer-motion'

interface BlobConfig {
  size: number
  color: string
  opacity: number
  blur: string
  duration: number
  initialX: string
  initialY: string
  animateX: string[]
  animateY: string[]
}

const blobs: BlobConfig[] = [
  {
    size: 800,
    color: '#f97316',
    opacity: 0.08,
    blur: 'blur-[120px]',
    duration: 20,
    initialX: '10%',
    initialY: '20%',
    animateX: ['10%', '30%', '10%'],
    animateY: ['20%', '50%', '20%'],
  },
  {
    size: 700,
    color: '#1e3a8a',
    opacity: 0.06,
    blur: 'blur-[100px]',
    duration: 25,
    initialX: '60%',
    initialY: '10%',
    animateX: ['60%', '40%', '60%'],
    animateY: ['10%', '40%', '10%'],
  },
  {
    size: 600,
    color: '#7c3aed',
    opacity: 0.05,
    blur: 'blur-[90px]',
    duration: 22,
    initialX: '70%',
    initialY: '60%',
    animateX: ['70%', '50%', '70%'],
    animateY: ['60%', '30%', '60%'],
  },
]

export function AnimatedMeshBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: -30 }}
      aria-hidden="true"
    >
      {blobs.map((blob, index) => (
        <motion.div
          key={index}
          className={`absolute rounded-full ${blob.blur}`}
          style={{
            width: blob.size,
            height: blob.size,
            backgroundColor: blob.color,
            opacity: blob.opacity,
            left: blob.initialX,
            top: blob.initialY,
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            left: blob.animateX,
            top: blob.animateY,
          }}
          transition={{
            duration: blob.duration,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      ))}
    </div>
  )
}
