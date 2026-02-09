'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  FileText,
  ImageIcon,
  Video,
  Code,
  Zap,
  BarChart3,
} from 'lucide-react'
import { motion } from 'framer-motion'

const tools = [
  {
    id: 'pdf-tools',
    title: 'PDF Tools',
    description: 'Convert, merge, split, and optimize PDF documents.',
    icon: FileText,
    tools: ['PDF to Image', 'Image to PDF', 'Merge PDFs', 'Compress PDF'],
    href: '/tools/pdf',
    color: 'from-primary',
  },
  {
    id: 'image-tools',
    title: 'Image Tools',
    description: 'Convert and optimize images for web and print.',
    icon: ImageIcon,
    tools: ['JPG to PNG', 'WebP Conversion', 'Resize Images', 'Compress'],
    href: '/tools/image',
    color: 'from-accent',
  },
  {
    id: 'video-tools',
    title: 'Video Tools',
    description: 'Convert video formats and compress media files.',
    icon: Video,
    tools: ['MP4 Conversion', 'Video to GIF', 'Compress Video', 'Extract Audio'],
    href: '/tools/video',
    color: 'from-primary',
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    description: 'Format, minify, and convert code and data.',
    icon: Code,
    tools: ['JSON Formatter', 'Base64 Encoder', 'QR Code', 'Regex Tester'],
    href: '/tools/developer',
    color: 'from-accent',
  },
  {
    id: 'utilities',
    title: 'Utilities',
    description: 'Essential tools for daily tasks.',
    icon: Zap,
    tools: ['Unit Converter', 'Color Converter', 'Text Tools', 'Hash Generator'],
    href: '/tools/utilities',
    color: 'from-primary',
  },
  {
    id: 'data-tools',
    title: 'Data Tools',
    description: 'Process and analyze your data files.',
    icon: BarChart3,
    tools: ['CSV to JSON', 'Excel Converter', 'SQL Formatter', 'XML Tools'],
    href: '/tools/data',
    color: 'from-accent',
  },
]

export function ToolCategories() {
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
    <section id="tools" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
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
            Everything You Need
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-lg text-foreground/60 max-w-2xl mx-auto"
          >
            Comprehensive tools for every conversion need. All free. All fast. All secure.
          </motion.p>
        </motion.div>

        {/* Tool Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {tools.map((tool) => {
            const IconComponent = tool.icon
            return (
              <motion.div key={tool.id} variants={itemVariants}>
                <Link href={tool.href}>
                  <div className="group relative h-full bg-card rounded-xl border border-border p-6 sm:p-8 hover:border-primary/30 transition-all duration-300 hover:shadow-lg cursor-pointer">
                    {/* Gradient background on hover */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-primary to-accent -z-10" />

                    {/* Icon */}
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {tool.title}
                    </h3>
                    <p className="text-sm text-foreground/60 mb-6">
                      {tool.description}
                    </p>

                    {/* Tools List */}
                    <div className="mb-6 space-y-2">
                      {tool.tools.map((t) => (
                        <div
                          key={t}
                          className="flex items-center gap-2 text-sm text-foreground/50"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-primary/50" />
                          {t}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Button
                      variant="ghost"
                      className="w-full justify-between group/btn hover:bg-primary/10"
                    >
                      <span>Explore Tools</span>
                      <svg
                        className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Button>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
