'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { routes } from '@/lib/routes'
import { ArrowRight, Search } from 'lucide-react'
import { useState } from 'react'

const blogPosts = [
  {
    id: 'getting-started-pdf-conversion',
    title: 'Getting Started with PDF Conversion: A Complete Guide',
    excerpt:
      'Learn how to convert PDFs to images, Word documents, and other formats with ease using iConverNow.',
    content:
      'PDF conversion is one of the most common file operations. In this comprehensive guide, we explore the best practices for converting PDFs to various formats...',
    author: 'Sarah Johnson',
    date: '2024-02-01',
    category: 'Tutorial',
    readTime: 5,
    image: '/blog/pdf-guide.jpg',
  },
  {
    id: 'image-optimization-tips',
    title: '10 Best Practices for Image Optimization',
    excerpt:
      'Discover how to compress and optimize images without losing quality. Perfect for web developers and content creators.',
    content:
      'Image optimization is crucial for web performance. This article covers compression techniques, format selection, and more...',
    author: 'Mike Chen',
    date: '2024-01-28',
    category: 'Tips & Tricks',
    readTime: 7,
    image: '/blog/image-optimization.jpg',
  },
  {
    id: 'batch-processing-workflow',
    title: 'Increase Your Productivity with Batch Processing',
    excerpt:
      'Convert multiple files at once and save hours of repetitive work. Learn how batch processing can transform your workflow.',
    content:
      'Batch processing is a powerful feature that can significantly increase your productivity. Learn how to leverage this capability...',
    author: 'Emma Davis',
    date: '2024-01-25',
    category: 'Productivity',
    readTime: 6,
    image: '/blog/batch-processing.jpg',
  },
  {
    id: 'video-format-comparison',
    title: 'Video Format Comparison: MP4 vs WebM vs MKV',
    excerpt:
      'Understand the differences between popular video formats and choose the right one for your needs.',
    content:
      'Choosing the right video format depends on your use case. This guide compares the most popular formats used today...',
    author: 'James Wilson',
    date: '2024-01-22',
    category: 'Technical',
    readTime: 8,
    image: '/blog/video-formats.jpg',
  },
  {
    id: 'file-security-best-practices',
    title: 'File Security and Privacy: What You Need to Know',
    excerpt:
      'Protect your sensitive files during conversion. Learn about our security practices and how to keep your data safe.',
    content:
      'Security is paramount when working with files. This article explains how iConverNow protects your data and best practices...',
    author: 'Lisa Anderson',
    date: '2024-01-19',
    category: 'Security',
    readTime: 6,
    image: '/blog/security.jpg',
  },
  {
    id: 'api-integration-guide',
    title: 'Integrate File Conversion into Your Application',
    excerpt:
      'A technical guide to using the iConverNow API for seamless file conversion integration.',
    content:
      'Our API makes it easy to add file conversion capabilities to your application. This guide covers authentication, endpoints, and examples...',
    author: 'David Kumar',
    date: '2024-01-16',
    category: 'Developer',
    readTime: 10,
    image: '/blog/api-integration.jpg',
  },
]

const categories = ['All', 'Tutorial', 'Tips & Tricks', 'Productivity', 'Technical', 'Security', 'Developer']

export function BlogClient() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-background py-12 sm:py-16 md:py-20 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              iConverNow Blog
            </h1>
            <p className="text-lg text-foreground/60 text-balance">
              Tips, guides, and industry insights for file conversion and document management.
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Search Bar */}
            <div className="mb-8 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-secondary/30 text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary/50"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-secondary/50 text-foreground/70 hover:text-foreground border border-border'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {filteredPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col"
                  >
                    {/* Image Placeholder */}
                    <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center text-foreground/20 text-2xl font-semibold">
                        {post.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      {/* Meta */}
                      <div className="flex items-center justify-between gap-4 mb-3 text-sm text-foreground/60">
                        <span className="inline-block px-2 py-1 rounded bg-primary/10 text-primary text-xs font-medium">
                          {post.category}
                        </span>
                        <span>{post.readTime} min read</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-foreground/60 text-sm mb-4 flex-1">{post.excerpt}</p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <p className="text-xs text-foreground/50">{post.author}</p>
                          <p className="text-xs text-foreground/40">
                            {new Date(post.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                        <Link href={routes.blogPost(post.id)}>
                          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white transition-colors">
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-foreground/60 mb-4">No articles found matching your search.</p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('All')
                  }}
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="bg-primary/5 border-t border-b border-border py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Stay Updated</h2>
            <p className="text-foreground/60 mb-8">
              Get the latest tips and updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary/50"
              />
              <button className="px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
