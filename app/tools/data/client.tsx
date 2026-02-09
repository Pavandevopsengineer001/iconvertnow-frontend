'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { BarChart3, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const dataTools = [
  {
    title: 'CSV to JSON',
    description: 'Convert CSV files to JSON format.',
    href: '/tools/csv-to-json',
    features: ['Batch conversion', 'Custom delimiter', 'Header detection'],
  },
  {
    title: 'Excel Converter',
    description: 'Convert Excel files to CSV, JSON, or other formats.',
    href: '/tools/excel-converter',
    features: ['Multi-sheet', 'Format options', 'Data preservation'],
  },
  {
    title: 'SQL Formatter',
    description: 'Format and beautify SQL queries.',
    href: '/tools/sql-formatter',
    features: ['Auto format', 'Syntax highlight', 'Query validation'],
  },
  {
    title: 'XML Tools',
    description: 'Format, validate, and convert XML documents.',
    href: '/tools/xml-tools',
    features: ['Validate XML', 'Pretty print', 'Minify option'],
  },
]

export function DataToolsHubClient() {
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
                <BarChart3 className="h-7 w-7 text-primary" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                Data Tools
              </h1>
              <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
                Professional data processing tools. Convert and format your data files with ease.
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
              {dataTools.map((tool) => (
                <motion.div key={tool.href} variants={itemVariants}>
                  <Link href={tool.href}>
                    <div className="group relative h-full bg-card rounded-xl border border-border p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 cursor-pointer">
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                        <BarChart3 className="h-6 w-6 text-primary" />
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {tool.title}
                      </h3>
                      <p className="text-foreground/60 mb-4">
                        {tool.description}
                      </p>

                      <div className="mb-6 space-y-2">
                        {tool.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2 text-sm text-foreground/50">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <Button
                        variant="default"
                        className="w-full justify-between group/btn"
                      >
                        <span>Open Tool</span>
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
