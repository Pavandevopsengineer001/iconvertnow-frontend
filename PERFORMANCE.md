# Performance Optimization Guide

## Core Web Vitals Targets

| Metric | Target | Status |
|--------|--------|--------|
| LCP (Largest Contentful Paint) | < 1.8s | ✅ |
| CLS (Cumulative Layout Shift) | < 0.05 | ✅ |
| INP (Interaction to Next Paint) | < 200ms | ✅ |
| FCP (First Contentful Paint) | < 1.3s | ✅ |

## Image Optimization

### Best Practices Implemented

1. **Next.js Image Component**
   - Automatic format conversion (WebP, AVIF)
   - Responsive srcset generation
   - Lazy loading by default
   - Blur placeholder support

2. **Image Guidelines**
   ```tsx
   import Image from 'next/image'
   
   <Image
     src="/images/icon.png"
     alt="Description"
     width={32}
     height={32}
     priority={false}  // Set true only for above-the-fold
   />
   ```

3. **Recommendations**
   - Use SVG for logos and icons
   - Use PNG/WebP for images
   - Maximum image width: 1200px
   - Compress before uploading

## Font Optimization

### Current Setup
- Google Fonts: Geist, Geist Mono
- Variable fonts for reduced file size
- Font subsetting: Latin only
- Font display: `swap` strategy

### Font Loading
```tsx
const geistSans = Geist({ 
  variable: '--font-geist',
  subsets: ['latin']
})

// Apply in CSS
body {
  font-family: var(--font-geist)
}
```

## Code Splitting

### Automatic Splitting
- Route-based: Each tool page is a separate bundle
- Component-based: Heavy components lazy-loaded
- Library splitting: Large dependencies isolated

### Dynamic Imports
```tsx
const HeavyComponent = dynamic(() => import('@/components/heavy'), {
  loading: () => <Skeleton />,
})
```

## JavaScript Optimization

### Bundle Strategy
- Minimal JS on homepage
- Tool pages: on-demand loading
- Third-party scripts: deferred
- No blocking scripts in `<head>`

### Hydration Strategy
- Selective hydration for interactive components
- Static components use React Server Components
- Avoid hydration mismatches

### Measuring Bundle Size
```bash
npm run build
# Check .next/static/chunks for bundle analysis
```

## CSS Optimization

### Tailwind CSS
- Production build purges unused classes
- CSS file size: ~30KB (gzipped)
- No custom CSS unless necessary
- Utility-first approach

### Global Styles
- Located in `app/globals.css`
- Minimal base styles
- Component styles in component files
- Design tokens via CSS variables

## Rendering Optimization

### Server-Side Rendering
- Layout files: Server components
- Page files: Mix of server and client
- Benefits: Better SEO, faster initial load

### Client-Side Rendering
- Interactive components: Client boundary
- State management: React hooks
- Benefits: Smooth interactions, animations

### Streaming
```tsx
// app/layout.tsx
<Suspense fallback={<Loading />}>
  <ToolCategories />
</Suspense>
```

## Animation Performance

### Best Practices
- Use GPU-accelerated properties only
  - `transform`
  - `opacity`
  - NO: `width`, `height`, `left`, `top`

- Respect user preferences
  ```tsx
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ```

- Limit animation complexity
  - Max 3 simultaneous animations per element
  - Duration: 0.2s - 0.8s
  - Ease: easeOut (most common)

### Framer Motion
- Library: Lightweight (~40KB)
- GPU acceleration built-in
- Respects prefers-reduced-motion

## Database & API Strategy

### Preparation for Backend
- API routes structure ready
- RESTful endpoints planned
- Error handling patterns established
- Rate limiting infrastructure

### Current: Client-Side Only
- File validation in browser
- No server calls yet
- Mock conversion simulation
- Browser storage of results

## Caching Strategy

### Static Assets
```
Cache-Control: public, max-age=31536000, immutable
```
- Images, fonts, CSS bundles
- Content hash in filename

### HTML Pages
```
Cache-Control: public, max-age=3600, s-maxage=86400
```
- Revalidation after 1 hour
- CDN cache: 24 hours

### API Responses (Future)
```
Cache-Control: public, max-age=60, stale-while-revalidate=3600
```
- Cache 1 minute
- Serve stale while revalidating up to 1 hour

## Monitoring Performance

### Metrics to Track
1. Core Web Vitals
2. Time to Interactive (TTI)
3. First Input Delay (FID)
4. Largest Contentful Paint (LCP)
5. Cumulative Layout Shift (CLS)

### Tools
- Google PageSpeed Insights
- WebPageTest
- GTmetrix
- Chrome DevTools
- Lighthouse

### Implementation
```bash
# Lighthouse CLI
npx lighthouse https://iconvertnow.com --output-path=./report.html
```

## Browser Performance API

### Monitoring Code
```tsx
// Measure page load time
useEffect(() => {
  if (typeof window !== 'undefined' && window.performance) {
    window.addEventListener('load', () => {
      const perfData = window.performance.timing
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
      console.log('Page Load Time:', pageLoadTime)
    })
  }
}, [])
```

## Production Checklist

### Before Deployment
- [ ] All images optimized with next/image
- [ ] No console errors or warnings
- [ ] Lighthouse score > 90
- [ ] Mobile performance tested
- [ ] All routes have metadata
- [ ] Forms validated on client and server
- [ ] Error boundaries implemented
- [ ] Loading states for async operations

### After Deployment
- [ ] Monitor Core Web Vitals
- [ ] Setup error tracking (Sentry)
- [ ] Configure analytics
- [ ] Monitor uptime
- [ ] Setup performance alerts

## Common Issues & Solutions

### High LCP
**Cause**: Large image/slow TTFB
**Solution**: 
- Use next/image with priority={true}
- Optimize server response time
- Use CDN for static assets

### High CLS
**Cause**: Dynamic content shifting layout
**Solution**:
- Set explicit dimensions for images/videos
- Avoid inserting dynamic content above fold
- Use Suspense boundaries

### High INP
**Cause**: Heavy JavaScript on interaction
**Solution**:
- Break up long tasks with setTimeout
- Defer non-critical operations
- Optimize event handlers

## Performance Budget

### Target Bundle Sizes
| Type | Size | Gzipped |
|------|------|---------|
| JS Bundle | < 300KB | < 100KB |
| CSS | < 50KB | < 15KB |
| Fonts | < 200KB | - |
| Total | < 550KB | < 150KB |

### Monitoring
```bash
# Generate bundle analysis
npm run build -- --analyze
```

## Future Optimizations

1. **Edge Computing**
   - Cloudflare Workers
   - Vercel Edge Functions
   - Global response times

2. **Advanced Caching**
   - Service Workers
   - IndexedDB for offline
   - Incremental Static Regeneration

3. **Advanced Images**
   - AVIF format support
   - Client hints
   - Responsive images with art direction

4. **Database**
   - Query optimization
   - Caching layer (Redis)
   - Read replicas for scaling

## Resources

- [Web Vitals](https://web.dev/vitals/)
- [Next.js Performance](https://nextjs.org/docs/advanced-features/measuring-performance)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)
- [Framer Motion Performance](https://www.framer.com/motion/)

## Support

For performance issues:
1. Check Lighthouse report
2. Use Chrome DevTools Performance tab
3. Monitor Real User Metrics (RUM)
4. Profile with Chrome Profiler
