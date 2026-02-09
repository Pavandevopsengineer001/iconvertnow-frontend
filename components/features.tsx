'use client'

import { motion } from 'framer-motion'
import {
  CheckCircle,
  Shield,
  Zap,
  Globe,
  Layers,
  BarChart3,
} from 'lucide-react'

const features = [
  {
    name: 'One-Click Conversion',
    description: 'Simply drag and drop your file or click to upload. Conversion starts instantly.',
    icon: Zap,
  },
  {
    name: 'Military-Grade Security',
    description: 'Your files are encrypted in transit and at rest. Deleted immediately after processing.',
    icon: Shield,
  },
  {
    name: 'Global CDN',
    description: 'Servers worldwide ensure lightning-fast processing from your location.',
    icon: Globe,
  },
  {
    name: 'Batch Processing',
    description: 'Convert multiple files simultaneously to save time and effort.',
    icon: Layers,
  },
  {
    name: 'Quality Preservation',
    description: 'Advanced algorithms maintain file quality while reducing size.',
    icon: CheckCircle,
  },
  {
    name: 'Advanced Analytics',
    description: 'Track your conversions and get insights on usage patterns.',
    icon: BarChart3,
  },
]

export function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="features" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          className="text-center mb-16 sm:mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance mb-4"
          >
            Why Choose iConverNow?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-foreground/60 max-w-2xl mx-auto"
          >
            Built for speed, security, and simplicity. The perfect conversion tool for modern teams.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature) => {
            const IconComponent = feature.icon
            return (
              <motion.div key={feature.name} variants={itemVariants}>
                <div className="relative">
                  {/* Icon */}
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors">
                    <IconComponent className="h-6 w-6 text-accent" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {feature.name}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
