'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { routes } from '@/lib/routes'
import { ArrowLeft, Share2, Copy } from 'lucide-react'
import { useState } from 'react'

// Mock blog post data - replace with actual data fetching
const blogPostsData: Record<
  string,
  {
    title: string
    excerpt: string
    content: string
    author: string
    date: string
    category: string
    readTime: number
    image: string
    relatedPosts: string[]
  }
> = {
  'getting-started-pdf-conversion': {
    title: 'Getting Started with PDF Conversion: A Complete Guide',
    excerpt: 'Learn how to convert PDFs to images, Word documents, and other formats with ease.',
    content: `PDF conversion is one of the most common file operations. Whether you're a business professional, student, or content creator, you've likely needed to convert a PDF at some point.

In this comprehensive guide, we'll explore everything you need to know about PDF conversion using iConverNow:

**Why Convert PDFs?**

PDFs are great for document sharing and preservation, but sometimes you need the flexibility that other formats offer. Common reasons to convert PDFs include:
- Editing content that's locked in PDF format
- Extracting images from multi-page documents
- Creating web-friendly versions
- Making content more accessible
- Reducing file size for easier sharing

**Supported Formats**

iConverNow supports conversion to:
- Images (PNG, JPG, WebP)
- Documents (Word, Excel, PowerPoint)
- Text (TXT, RTF)
- Data (CSV, JSON)

**Step-by-Step Conversion**

1. Upload your PDF file using our simple drag-and-drop interface
2. Select your desired output format
3. Adjust any settings (quality, compression, etc.)
4. Click "Convert Now"
5. Download your converted file

**Pro Tips**

- For better OCR results with scanned PDFs, ensure the resolution is at least 150 DPI
- Large PDFs (over 100MB) may take longer to process
- Batch processing can save you time if you have multiple files
- Use our preset configurations to speed up repetitive tasks

**Conclusion**

PDF conversion doesn't have to be complicated. With iConverNow, you can convert your files in seconds with just a few clicks. Try it out today!`,
    author: 'Sarah Johnson',
    date: '2024-02-01',
    category: 'Tutorial',
    readTime: 5,
    image: '/blog/pdf-guide.jpg',
    relatedPosts: ['image-optimization-tips', 'batch-processing-workflow'],
  },
  'image-optimization-tips': {
    title: '10 Best Practices for Image Optimization',
    excerpt: 'Discover how to compress and optimize images without losing quality.',
    content: `Image optimization is crucial for web performance and user experience. Large, unoptimized images can significantly slow down your website and consume excessive bandwidth.

**1. Choose the Right Format**

- JPG: Best for photos and complex images
- PNG: Ideal for graphics and images requiring transparency
- WebP: Modern format with superior compression
- SVG: Perfect for icons and vector graphics

**2. Compress Without Losing Quality**

Modern compression techniques can reduce file size by 50-80% without visible quality loss. Tools like iConverNow use advanced algorithms to find the perfect balance.

**3. Resize for Your Use Case**

Don't serve desktop-sized images to mobile users. Create multiple versions optimized for different screen sizes.

**4. Use Responsive Images**

Implement srcset and picture elements to serve the right image size for each device.

**5. Lazy Load Images**

Defer loading of images below the fold to improve initial page load time.

**6. Remove Metadata**

Strip unnecessary EXIF data to reduce file size further.

**7. Consider Context**

The "best" optimization depends on your specific use case and audience.

**8. Test Performance**

Use tools to measure the impact of your optimizations.

**9. Automate the Process**

Build image optimization into your development workflow.

**10. Monitor Over Time**

Keep track of image performance metrics and adjust as needed.

**Conclusion**

By following these practices, you can dramatically improve your website performance while maintaining visual quality.`,
    author: 'Mike Chen',
    date: '2024-01-28',
    category: 'Tips & Tricks',
    readTime: 7,
    image: '/blog/image-optimization.jpg',
    relatedPosts: ['getting-started-pdf-conversion', 'file-security-best-practices'],
  },
  'batch-processing-workflow': {
    title: 'Increase Your Productivity with Batch Processing',
    excerpt: 'Convert multiple files at once and save hours of repetitive work.',
    content: `If you find yourself converting multiple files regularly, batch processing is a game-changer. Let's explore how to leverage this powerful feature.

**What is Batch Processing?**

Batch processing allows you to convert multiple files simultaneously with a single set of parameters. Instead of converting files one by one, you can queue up dozens or hundreds of files and let the system handle them automatically.

**Time Savings**

Consider this scenario: You have 50 PDF files that need to be converted to images. Without batch processing:
- Converting manually: 50 × 2 minutes = 100 minutes

With batch processing:
- Upload all files: 5 minutes
- Set parameters: 1 minute
- Wait for processing: 20 minutes
- Total: 26 minutes

That's a 74% time savings!

**Getting Started**

1. Navigate to your desired conversion tool
2. Select "Batch Mode" (if available)
3. Upload multiple files at once
4. Set your conversion parameters
5. Start the batch job

**Best Practices**

- Group similar files together for consistent results
- Don't exceed your plan's daily limits
- Monitor progress and adjust as needed
- Save your preset settings for repeated workflows

**Advanced Tips**

- Use our API for scheduled batch jobs
- Create custom workflows for your specific needs
- Integrate with your existing tools and systems

**Conclusion**

Batch processing transforms repetitive conversion tasks into efficient, automated workflows. Start using it today to reclaim hours of productive time.`,
    author: 'Emma Davis',
    date: '2024-01-25',
    category: 'Productivity',
    readTime: 6,
    image: '/blog/batch-processing.jpg',
    relatedPosts: ['api-integration-guide', 'image-optimization-tips'],
  },
  'video-format-comparison': {
    title: 'Video Format Comparison: MP4 vs WebM vs MKV',
    excerpt: 'Understand the differences between popular video formats.',
    content: `Choosing the right video format depends on your specific needs. Let's compare three of the most popular formats used today.

**MP4 (MPEG-4)**

MP4 is the most widely supported video format today. It uses H.264 or H.265 video codec with AAC audio.

Pros:
- Excellent compatibility across devices and platforms
- Good compression ratio
- Streaming-friendly

Cons:
- Slightly larger file sizes than modern formats
- Limited flexibility for advanced features

**WebM**

WebM is a modern open-source format developed by Google, using VP9 video codec.

Pros:
- Superior compression (20-35% smaller than MP4)
- Free and open-source
- Excellent for web delivery

Cons:
- Limited support on some devices
- Requires modern browsers

**MKV (Matroska)**

MKV is a flexible container format supporting multiple video and audio streams.

Pros:
- Supports multiple languages and subtitle tracks
- Excellent for archival
- Highly flexible

Cons:
- Poor streaming support
- Not widely supported on mobile devices

**Comparison Table**

| Feature | MP4 | WebM | MKV |
|---------|-----|------|-----|
| Compatibility | Excellent | Good | Fair |
| Compression | Good | Excellent | Good |
| Streaming | Excellent | Good | Poor |
| File Size | Medium | Small | Large |

**Recommendations**

- Use MP4 for general purpose and streaming
- Use WebM for web applications
- Use MKV for archival and flexibility

**Conclusion**

The best format depends on your specific use case. Consider your audience, platform, and requirements when making your choice.`,
    author: 'James Wilson',
    date: '2024-01-22',
    category: 'Technical',
    readTime: 8,
    image: '/blog/video-formats.jpg',
    relatedPosts: ['api-integration-guide', 'batch-processing-workflow'],
  },
  'file-security-best-practices': {
    title: 'File Security and Privacy: What You Need to Know',
    excerpt: 'Protect your sensitive files during conversion.',
    content: `Security is paramount when working with files. Here's everything you need to know about protecting your data.

**Our Security Practices**

At iConverNow, we take security seriously:
- All data is encrypted in transit (HTTPS)
- Files are automatically deleted after 24 hours
- No file sharing or storage
- Regular security audits
- GDPR and CCPA compliant

**Best Practices for Users**

1. Use Secure Connections: Always use HTTPS
2. Check URLs: Verify you're on the correct domain
3. Avoid Sensitive Data: Don't convert highly confidential files online
4. Enable 2FA: Use two-factor authentication on your account
5. Update Software: Keep your browser and OS updated
6. Use VPN: Consider using a VPN for additional privacy
7. Review Permissions: Check what permissions apps request

**For Enterprise Users**

- Request on-premise deployment
- Implement custom security policies
- Use SSO integration
- Regular security assessments
- Dedicated support team

**Red Flags to Watch**

- Requests to share passwords
- Unsecured file sharing links
- Lack of privacy policy
- Unclear data retention practices
- No encryption

**Conclusion**

By following these practices and using reputable services like iConverNow, you can convert your files safely and securely.`,
    author: 'Lisa Anderson',
    date: '2024-01-19',
    category: 'Security',
    readTime: 6,
    image: '/blog/security.jpg',
    relatedPosts: ['getting-started-pdf-conversion', 'video-format-comparison'],
  },
  'api-integration-guide': {
    title: 'Integrate File Conversion into Your Application',
    excerpt: 'A technical guide to using the iConverNow API.',
    content: `Our API makes it easy to add file conversion capabilities to your application. This guide covers everything you need to get started.

**API Overview**

The iConverNow API provides RESTful endpoints for:
- File upload and conversion
- Batch job management
- Format and capability querying
- Webhook notifications
- Account management

**Authentication**

All API requests require an API key:

\`\`\`bash
curl -H "Authorization: Bearer YOUR_API_KEY" https://api.iconvertnow.com/v1/convert
\`\`\`

**Basic Conversion**

\`\`\`bash
curl -X POST https://api.iconvertnow.com/v1/convert \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "file=@document.pdf" \\
  -F "output_format=png"
\`\`\`

**Batch Processing**

\`\`\`bash
curl -X POST https://api.iconvertnow.com/v1/batch \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -F "files=@file1.pdf" \\
  -F "files=@file2.pdf" \\
  -F "output_format=png"
\`\`\`

**Webhooks**

Receive notifications when conversions complete:

\`\`\`json
{
  "event": "conversion.complete",
  "job_id": "job_123456",
  "output_url": "https://download.iconvertnow.com/file.png"
}
\`\`\`

**Error Handling**

Always handle errors gracefully:

\`\`\`json
{
  "error": "invalid_format",
  "message": "Format 'xyz' is not supported"
}
\`\`\`

**Rate Limiting**

- Free tier: 100 requests/hour
- Professional: Unlimited
- Enterprise: Custom limits

**Conclusion**

With our API, integrating file conversion into your app is straightforward. Start building today!`,
    author: 'David Kumar',
    date: '2024-01-16',
    category: 'Developer',
    readTime: 10,
    image: '/blog/api-integration.jpg',
    relatedPosts: ['batch-processing-workflow', 'file-security-best-practices'],
  },
}

interface BlogPostClientProps {
  slug: string
}

export function BlogPostClient({ slug }: BlogPostClientProps) {
  const [copied, setCopied] = useState(false)
  const post = blogPostsData[slug]

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Post Not Found</h1>
            <p className="text-foreground/60 mb-8">The blog post you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href={routes.blog}>Back to Blog</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleShare = () => {
    const url = `${typeof window !== 'undefined' ? window.location.href : ''}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Header */}
        <article className="bg-background border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
            <Link
              href={routes.blog}
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            <div className="mb-6 flex items-center gap-3">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                {post.category}
              </span>
              <span className="text-sm text-foreground/60">{post.readTime} min read</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              {post.title}
            </h1>

            <p className="text-lg text-foreground/60 mb-8">{post.excerpt}</p>

            <div className="flex items-center justify-between gap-4 py-6 border-t border-b border-border">
              <div>
                <p className="font-semibold text-foreground">{post.author}</p>
                <p className="text-sm text-foreground/60">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <button
                onClick={handleShare}
                className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Copy className="h-5 w-5 text-primary" />
                    <span className="text-sm text-primary">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-5 w-5" />
                    <span className="text-sm">Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </article>

        {/* Content */}
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-invert max-w-none">
            {post.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-foreground/80 leading-relaxed mb-6 whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Related Posts */}
          <div className="mt-16 pt-12 border-t border-border">
            <h3 className="text-2xl font-bold text-foreground mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {post.relatedPosts.map((relatedSlug) => {
                const relatedPost = blogPostsData[relatedSlug]
                return (
                  <Link
                    key={relatedSlug}
                    href={routes.blogPost(relatedSlug)}
                    className="group p-6 rounded-lg border border-border hover:border-primary/50 transition-colors"
                  >
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2">
                      {relatedPost.title}
                    </h4>
                    <p className="text-sm text-foreground/60 mb-4">{relatedPost.excerpt}</p>
                    <span className="text-primary text-sm font-semibold">Read more →</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* CTA */}
        <section className="bg-primary/5 border-t border-border py-12 sm:py-16 md:py-20 mt-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to convert your files?</h2>
            <p className="text-foreground/60 mb-8">
              Try iConverNow today and see how easy file conversion can be.
            </p>
            <Button
              asChild
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3"
            >
              <Link href={routes.tools.home}>Start Converting</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
