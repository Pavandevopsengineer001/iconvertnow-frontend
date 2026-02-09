'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { FileText, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const pdfTools = [
  {
    title: 'PDF to Image',
    description: 'Convert PDF pages to high-quality PNG or JPG images.',
    href: '/tools/pdf-to-image',
    icon: 'image',
    features: ['Batch conversion', 'Adjustable quality', 'Multiple formats'],
  },
  {
    title: 'Image to PDF',
    description: 'Combine multiple images into a single PDF document.',
    href: '/tools/image-to-pdf',
    icon: 'file',
    features: ['Merge images', 'Custom page size', 'High compression'],
  },
  {
    title: 'Merge PDFs',
    description: 'Combine multiple PDF files into one seamless document.',
    href: '/tools/merge-pdf',
    icon: 'merge',
    features: ['Unlimited files', 'Custom order', 'Fast processing'],
  },
  {
    title: 'Compress PDF',
    description: 'Reduce PDF file size while maintaining quality.',
    href: '/tools/compress-pdf',
    icon: 'zip',
    features: ['Ultra compression', 'Quality control', 'Batch mode'],
  },
]

export function PDFToolsHubClient() {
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
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-secondary/20">
          <div className="mx-auto max-w-4xl">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                <FileText className="h-7 w-7 text-primary" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                PDF Tools & Converters
              </h1>
              <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
                Everything you need to work with PDF files. Convert, merge, compress, and transform your documents for free.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {pdfTools.map((tool) => (
                <motion.div key={tool.href} variants={itemVariants}>
                  <Link href={tool.href}>
                    <div className="group relative h-full bg-card rounded-xl border border-border p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 cursor-pointer">
                      {/* Gradient background on hover */}
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                      {/* Icon */}
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                        <FileText className="h-6 w-6 text-primary" />
                      </div>

                      {/* Content */}
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {tool.title}
                      </h3>
                      <p className="text-foreground/60 mb-4">
                        {tool.description}
                      </p>

                      {/* Features */}
                      <div className="mb-6 space-y-2">
                        {tool.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm text-foreground/50">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <Button
                        variant="default"
                        className="w-full justify-between group/btn"
                      >
                        <span>Start Converting</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </Button>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
