'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Zap, Lock, Cloud } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative overflow-hidden py-12 sm:py-20 lg:py-28">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Fast. Secure. Reliable.
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance"
        >
          Transform Your Files,{' '}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Instantly
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-center text-lg text-foreground/60 leading-relaxed text-balance"
        >
          Convert PDF, images, videos, and more with industry-leading speed and quality. No installation, no registration. Just upload and convert.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 group"
          >
            <Link href="#tools" className="flex items-center gap-2">
              Start Converting Now
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="px-8 font-semibold bg-transparent"
          >
            <Link href="#features">Learn More</Link>
          </Button>
        </motion.div>

        {/* Trust Signals */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-accent/10">
                <Zap className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Lightning Fast</h3>
              <p className="text-sm text-foreground/60">Process files in seconds with optimized infrastructure.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                <Lock className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Bank-Level Security</h3>
              <p className="text-sm text-foreground/60">End-to-end encryption protects your files.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-secondary">
                <Cloud className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Cloud-Based</h3>
              <p className="text-sm text-foreground/60">Access from any device, anytime, anywhere.</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
