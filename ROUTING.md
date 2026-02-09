# iConverNow Complete Routing Guide

This document outlines all routes in the iConverNow application and their current implementation status.

## Quick Links for Testing

- Homepage: `/`
- Pricing: `/pricing`
- Blog: `/blog`
- About: `/about`
- Contact: `/contact`
- Privacy: `/privacy`
- Terms: `/terms`

## Main Pages (Working)

### Home
- **Route:** `/`
- **Path:** `app/page.tsx`
- **Status:** ✅ Active
- **Components:** Hero, ToolCategories, Features
- **Description:** Landing page with overview of all tools

### Pricing
- **Route:** `/pricing`
- **Path:** `app/pricing/page.tsx` + `app/pricing/client.tsx`
- **Status:** ✅ Active
- **Features:** Pricing plans, FAQ, comparison
- **Description:** Three-tier pricing model with detailed features

### Blog
- **Route:** `/blog`
- **Path:** `app/blog/page.tsx` + `app/blog/client.tsx`
- **Status:** ✅ Active
- **Features:** Search, category filter, 6 dummy posts
- **Description:** Blog listing with article previews

### Blog Post
- **Route:** `/blog/[slug]`
- **Path:** `app/blog/[slug]/page.tsx` + `app/blog/[slug]/client.tsx`
- **Status:** ✅ Active
- **Example Posts:**
  - `/blog/getting-started-pdf-conversion`
  - `/blog/image-optimization-tips`
  - `/blog/batch-processing-workflow`
  - `/blog/video-format-comparison`
  - `/blog/file-security-best-practices`
  - `/blog/api-integration-guide`
- **Description:** Individual blog posts with related content

### About
- **Route:** `/about`
- **Path:** `app/about/page.tsx`
- **Status:** ✅ Active
- **Description:** Company information and values

### Contact
- **Route:** `/contact`
- **Path:** `app/contact/page.tsx`
- **Status:** ✅ Active
- **Features:** Contact form, email, live chat info
- **Description:** Contact form and support information

### Privacy Policy
- **Route:** `/privacy`
- **Path:** `app/privacy/page.tsx`
- **Status:** ✅ Active
- **Description:** Privacy policy and data protection info

### Terms of Service
- **Route:** `/terms`
- **Path:** `app/terms/page.tsx`
- **Status:** ✅ Active
- **Description:** Terms and conditions

## Tools Pages (Working)

### Tools Hub
- **Route:** `/tools`
- **Path:** `app/tools/page.tsx`
- **Status:** ✅ Active
- **Description:** Main tools navigation hub

### Category Hubs (All Working)

#### PDF Tools
- **Route:** `/tools/pdf`
- **Path:** `app/tools/pdf/page.tsx` + `app/tools/pdf/client.tsx`
- **Tools Listed:**
  - PDF to Image (implemented)
  - PDF to Word (placeholder)
  - PDF Compress (placeholder)
  - Merge PDFs (placeholder)

#### Image Tools
- **Route:** `/tools/image`
- **Path:** `app/tools/image/page.tsx` + `app/tools/image/client.tsx`
- **Tools Listed:**
  - JPG to PNG (implemented)
  - Image Resize (placeholder)
  - Image Compress (placeholder)
  - WebP Converter (placeholder)

#### Video Tools
- **Route:** `/tools/video`
- **Path:** `app/tools/video/page.tsx` + `app/tools/video/client.tsx`
- **Tools Listed:**
  - MP4 Converter (placeholder)
  - Video Compress (placeholder)
  - WebM Converter (placeholder)
  - Video Trimmer (placeholder)

#### Developer Tools
- **Route:** `/tools/developer`
- **Path:** `app/tools/developer/page.tsx` + `app/tools/developer/client.tsx`
- **Tools Listed:**
  - JSON Formatter (placeholder)
  - Code Beautifier (placeholder)
  - Base64 Encoder (placeholder)
  - QR Code Generator (placeholder)

#### Utilities
- **Route:** `/tools/utilities`
- **Path:** `app/tools/utilities/page.tsx` + `app/tools/utilities/client.tsx`
- **Tools Listed:**
  - Unit Converter (placeholder)
  - Temperature Converter (placeholder)
  - Currency Converter (placeholder)
  - Color Converter (placeholder)

#### Data Tools
- **Route:** `/tools/data`
- **Path:** `app/tools/data/page.tsx` + `app/tools/data/client.tsx`
- **Tools Listed:**
  - CSV to JSON (placeholder)
  - XML to JSON (placeholder)
  - YAML Converter (placeholder)
  - Excel Converter (placeholder)

### Individual Tools (Sample Implementations)

#### PDF to Image
- **Route:** `/tools/pdf-to-image`
- **Path:** `app/tools/pdf-to-image/page.tsx` + `app/tools/pdf-to-image/client.tsx`
- **Status:** ✅ Fully Implemented
- **Features:**
  - File upload with drag-and-drop
  - Format selection (PNG/JPG)
  - Quality settings
  - Real-time progress tracking
  - Download section
  - Reset button for multiple conversions

#### JPG to PNG
- **Route:** `/tools/jpg-to-png`
- **Path:** `app/tools/jpg-to-png/page.tsx` + `app/tools/jpg-to-png/client.tsx`
- **Status:** ✅ Fully Implemented
- **Features:**
  - File upload with validation
  - Format conversion
  - Progress tracking
  - Download management

## Routing Structure

### File Organization
```
app/
├── page.tsx                          # Home
├── pricing/
│   ├── page.tsx                      # Server component with metadata
│   └── client.tsx                    # Client component
├── blog/
│   ├── page.tsx                      # Blog listing server component
│   ├── client.tsx                    # Blog listing client component
│   └── [slug]/
│       ├── page.tsx                  # Blog post server component
│       └── client.tsx                # Blog post client component
├── about/
│   └── page.tsx                      # About page
├── contact/
│   └── page.tsx                      # Contact page
├── privacy/
│   └── page.tsx                      # Privacy page
├── terms/
│   └── page.tsx                      # Terms page
└── tools/
    ├── page.tsx                      # Tools hub
    ├── pdf/
    │   ├── page.tsx                  # PDF category server
    │   └── client.tsx                # PDF category client
    ├── image/
    │   ├── page.tsx                  # Image category server
    │   └── client.tsx                # Image category client
    ├── video/
    │   ├── page.tsx                  # Video category server
    │   └── client.tsx                # Video category client
    ├── developer/
    │   ├── page.tsx                  # Developer category server
    │   └── client.tsx                # Developer category client
    ├── utilities/
    │   ├── page.tsx                  # Utilities category server
    │   └── client.tsx                # Utilities category client
    ├── data/
    │   ├── page.tsx                  # Data category server
    │   └── client.tsx                # Data category client
    ├── pdf-to-image/
    │   ├── page.tsx                  # Server component with metadata
    │   └── client.tsx                # Client component
    └── jpg-to-png/
        ├── page.tsx                  # Server component with metadata
        └── client.tsx                # Client component
```

## Routing Configuration

All routes are centralized in `lib/routes.ts`:

```typescript
export const routes = {
  home: '/',
  pricing: '/pricing',
  blog: '/blog',
  blogPost: (slug: string) => `/blog/${slug}`,
  tools: { home: '/tools', pdf: '/tools/pdf', ... },
  pdfToImage: '/tools/pdf-to-image',
  ...
}
```

## Navigation Usage

### Using Routes in Components
```typescript
import Link from 'next/link'
import { routes } from '@/lib/routes'

// In your component:
<Link href={routes.pricing}>View Pricing</Link>
<Link href={routes.blog}>Blog</Link>
<Link href={routes.blogPost('my-article')}>Read Article</Link>
<Link href={routes.tools.pdf}>PDF Tools</Link>
```

### Header Navigation
The header component automatically uses routes from `lib/routes.ts`:
- Tools
- Features
- Pricing
- Blog

### Footer Links
Footer is organized by category:
- Product: Tools, Pricing, Features
- Company: Blog, About, Contact
- Legal: Privacy, Terms, Cookies
- Social: GitHub, Twitter, LinkedIn

## Testing Routes

### Route Verification Utility
Use `lib/verify-routes.ts` to check route status:

```typescript
import { getRouteStats, getAllToolRoutes, isRouteValid } from '@/lib/verify-routes'

// Get statistics
const stats = getRouteStats()
console.log(`Total routes: ${stats.total}`)
console.log(`Active: ${stats.active}`)

// Check if route exists
if (isRouteValid('/tools/pdf-to-image')) {
  console.log('Route is available')
}

// Get all tool routes
const toolRoutes = getAllToolRoutes()
```

## Adding New Routes

### 1. Add to routes.ts
```typescript
export const routes = {
  ...existing,
  newTool: '/tools/new-tool',
}
```

### 2. Create page file
```bash
mkdir -p app/tools/new-tool
# Create page.tsx and client.tsx
```

### 3. Update sitemap.ts
```typescript
// Add new route to sitemap
routes.push({
  url: new URL('/tools/new-tool', 'https://iconvertnow.com'),
  lastModified: new Date(),
  changeFrequency: 'weekly',
  priority: 0.8,
})
```

### 4. Update verify-routes.ts
```typescript
// Add to allRoutes array
{ path: '/tools/new-tool', hasPage: true, category: 'tools', status: 'active' },
```

## SEO and Metadata

### Dynamic Metadata
Each page has proper SEO metadata:
```typescript
export const metadata: Metadata = {
  title: 'Page Title | iConverNow',
  description: 'Page description for search engines',
  openGraph: { ... },
  twitter: { ... },
}
```

### Sitemap
Auto-generated sitemap at `/sitemap.xml` includes:
- All main pages
- All tool pages
- Blog posts
- Proper change frequencies and priorities

### Robots.txt
Configured at `/public/robots.txt` to:
- Allow all paths for search engines
- Point to sitemap.xml
- Set crawl delay if needed

## Mobile Navigation

### Mobile Menu (Hamburger)
The header component includes a responsive mobile menu that:
- Collapses on screens < 768px
- Shows menu button
- Contains all navigation links
- Uses smooth animations

## Navigation Best Practices

1. **Always use routes from lib/routes.ts** - Ensures consistency
2. **Use client-side Link component** - Enables prefetching
3. **Add proper metadata** - Improves SEO
4. **Test all internal links** - Verify routing works
5. **Update routes config first** - Before creating new pages

## Current Status Summary

- ✅ Main pages: 7/7 active
- ✅ Tool categories: 6/6 active
- ✅ Tool implementations: 2/20+ active (PDF to Image, JPG to PNG)
- ✅ Blog posts: 6 sample posts with full routing
- ✅ Dynamic routes: Working (/blog/[slug])
- ✅ Routing config: Centralized and complete
- ✅ Navigation: Header, footer, breadcrumbs all working
- ✅ SEO: Metadata, sitemap, robots.txt configured

## Future Enhancements

- [ ] Add remaining tool implementations (18+)
- [ ] Implement real backend for conversions
- [ ] Add user authentication/accounts
- [ ] Implement API documentation route
- [ ] Add API key management pages
- [ ] Implement rate limiting dashboard
