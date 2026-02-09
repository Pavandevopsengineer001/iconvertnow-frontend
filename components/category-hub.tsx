'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { toolCategories } from '@/lib/routes'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface CategoryHubProps {
  categoryId: string
}

export function CategoryHub({ categoryId }: CategoryHubProps) {
  const category = toolCategories.find((c) => c.id === categoryId)

  if (!category) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Category Not Found</h1>
            <p className="text-foreground/60 mb-6">The category you're looking for doesn't exist.</p>
            <Link href="/tools" className="text-primary hover:underline">
              Back to All Tools →
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Breadcrumb */}
            <motion.div
              className="mb-8 flex items-center gap-2 text-sm text-foreground/60"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <Link href="/tools" className="hover:text-foreground transition-colors">
                Tools
              </Link>
              <span>/</span>
              <span>{category.name}</span>
            </motion.div>

            {/* Header */}
            <motion.div
              className="mb-16 sm:mb-20"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                {category.name}
              </motion.h1>
              <motion.p variants={itemVariants} className="text-lg text-foreground/60 max-w-2xl">
                {category.description}
              </motion.p>
            </motion.div>

            {/* Tools Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {category.tools.map((tool) => (
                <motion.div key={tool.name} variants={itemVariants}>
                  <Link href={tool.href}>
                    <div className="group h-full bg-card rounded-xl border border-border p-6 sm:p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-lg cursor-pointer">
                      <div className="flex items-start justify-between mb-4">
                        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors flex items-center justify-center">
                          <span className="text-primary font-bold">▸</span>
                        </div>
                        <ArrowRight className="h-5 w-5 text-primary/0 group-hover:text-primary transition-all" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-foreground/60 mt-2">Free conversion tool for your files</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Section */}
            <motion.div
              className="mt-20 p-8 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border text-center"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <h2 className="text-2xl font-bold mb-3">Need Something Else?</h2>
              <p className="text-foreground/60 mb-6">Explore all our conversion tools</p>
              <Link href="/tools" className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
                View All Tools
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
