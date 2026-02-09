'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { toolCategories } from '@/lib/routes'
import { motion } from 'framer-motion'
import { FileText, ImageIcon, Video, Code, Zap, BarChart3 } from 'lucide-react'

const categoryIcons = {
  pdf: FileText,
  image: ImageIcon,
  video: Video,
  developer: Code,
  utilities: Zap,
  data: BarChart3,
}

export function ToolsDirectoryClient() {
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
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <motion.div
              className="text-center mb-16 sm:mb-20"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                All Tools
              </motion.h1>
              <motion.p variants={itemVariants} className="text-lg text-foreground/60 max-w-2xl mx-auto">
                Browse our complete collection of free, fast, and secure conversion tools.
              </motion.p>
            </motion.div>

            {/* Categories Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {toolCategories.map((category) => {
                const IconComponent =
                  categoryIcons[category.id as keyof typeof categoryIcons] || FileText
                return (
                  <motion.div key={category.id} variants={itemVariants}>
                    <Link href={category.href}>
                      <div className="group h-full bg-card rounded-xl border border-border p-6 sm:p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-lg cursor-pointer">
                        {/* Icon */}
                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>

                        {/* Content */}
                        <h3 className="text-xl font-bold text-foreground mb-2">{category.name}</h3>
                        <p className="text-sm text-foreground/60 mb-6">{category.description}</p>

                        {/* Tools Count */}
                        <div className="text-sm font-medium text-primary">
                          {category.tools.length} tools →
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Featured Tools */}
            <motion.div
              className="mt-20 p-8 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
            >
              <h2 className="text-2xl font-bold mb-6">Popular Tools</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link href="/tools/pdf-to-image" className="group p-4 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                    PDF to Image →
                  </div>
                  <p className="text-sm text-foreground/60">Convert PDF pages to PNG or JPG</p>
                </Link>
                <Link href="/tools/jpg-to-png" className="group p-4 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                    JPG to PNG →
                  </div>
                  <p className="text-sm text-foreground/60">Add transparency to your images</p>
                </Link>
                <Link href="/tools/json-formatter" className="group p-4 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                    JSON Formatter →
                  </div>
                  <p className="text-sm text-foreground/60">Format and validate JSON code</p>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
