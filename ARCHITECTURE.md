# iConverNow Architecture & Implementation Guide

## Project Overview

iConverNow is a production-ready, enterprise-grade file conversion web application built with Next.js 16, TypeScript, and Tailwind CSS. The project is designed to be fast, scalable, and cloud-agnostic.

### Technology Stack

**Frontend:**
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS (design-token driven)
- Framer Motion (animations)
- React 19

**State Management:**
- React hooks for component state
- Framer Motion for animation state

**Design System:**
- Custom Tailwind configuration
- iConverNow brand colors (Primary Blue #1E88E5, Accent Orange #FB8C00)
- Consistent typography with Geist and Geist Mono

## Directory Structure

```
app/
├── layout.tsx                 # Root layout with metadata
├── page.tsx                   # Homepage
├── sitemap.ts                 # XML sitemap generation
├── globals.css                # Global styles & design tokens
└── tools/
    └── pdf-to-image/
        ├── page.tsx          # Server component with metadata
        └── client.tsx        # Client component

components/
├── header.tsx                 # Sticky navigation with mobile menu
├── footer.tsx                 # Footer with links and social
├── hero.tsx                   # Homepage hero section
├── tool-categories.tsx        # Tool grid showcase
├── features.tsx               # Feature highlight section
├── file-upload.tsx            # Drag-drop file upload component
├── conversion-progress.tsx    # Progress tracking UI
├── tool-layout.tsx            # Reusable tool page template
└── ui/                        # shadcn/ui components

lib/
├── utils.ts                   # Tailwind class utilities
├── animations.ts              # Framer Motion animation presets
└── seo.ts                     # SEO configuration & utilities

public/
├── images/
│   └── iconvernow.png        # Brand logo
└── robots.txt                 # Search engine crawler config

styles/
└── globals.css                # Alternative global styles location
```

## Design System

### Color Tokens

The design system uses CSS custom properties for theming:

- **Primary Blue**: `hsl(215, 90%, 58%)` - Trust, technology, stability
- **Accent Orange**: `hsl(32, 100%, 49%)` - Action, speed, CTA
- **Dark Text**: `hsl(215, 28%, 17%)` - Primary foreground
- **Light Background**: `hsl(210, 40%, 98%)` - Primary background
- **Borders**: `hsl(210, 14%, 89%)` - Subtle separators

### Typography

- **Headings**: Geist (variable font)
- **Body**: Geist
- **Mono**: Geist Mono
- **Line Height**: 1.4-1.6 for readability

### Responsive Design

Mobile-first approach with breakpoints:
- Base: 360px+
- `sm`: 640px+
- `md`: 768px+
- `lg`: 1024px+
- `xl`: 1280px+

## Component Architecture

### Server vs Client Components

**Server Components (RSC):**
- Layout components
- Page metadata
- Static content

**Client Components ('use client'):**
- Interactive components (Header, Hero, FileUpload)
- State management
- Event handlers
- Animations

### Key Components

#### Header
- Sticky positioning with scroll-based styling
- Mobile hamburger menu
- Logo and navigation links
- CTA button

#### FileUpload
- Drag-and-drop support
- Multiple file selection
- File validation (size, format)
- Error messaging
- Progress visualization

#### ConversionProgress
- Real-time progress tracking
- Status indicators (pending, processing, completed, error)
- Individual file progress bars
- Download buttons for completed files

#### ToolLayout
- Reusable template for tool pages
- Consistent header and footer
- Hero section with description
- Content area

## Animation System

Framer Motion animations respect `prefers-reduced-motion`:

### Core Animations
- `fadeIn` - Opacity transition
- `fadeInUp` - Fade + slide up
- `slideInLeft/Right` - Directional slide
- `scaleIn` - Scale from small to full size
- `cardHover` - Lift effect on cards
- `staggerContainer` - Parent for list animations

### Usage
```tsx
import { staggerContainer, staggerItem } from '@/lib/animations'

<motion.div variants={staggerContainer} initial="hidden" animate="visible">
  {items.map((item) => (
    <motion.div key={item.id} variants={staggerItem}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

## SEO Strategy

### Meta Tags
- Dynamic metadata per page
- Open Graph tags for social sharing
- Twitter Card support
- Structured data (JSON-LD)

### Sitemap
- Auto-generated XML sitemap
- Tool pages prioritized at 0.8-0.9
- Dynamic routing support

### Performance Targets
- **LCP** < 1.8s
- **CLS** < 0.05
- **INP** < 200ms
- **FCP** < 1.3s

### Implementation
- Image optimization with `next/image`
- Code splitting for tool pages
- Static generation where possible
- Font optimization with `next/font`

## Performance Optimization

### Code Splitting
- Tool pages lazy-loaded
- Component-level code splitting
- Dynamic imports for heavy dependencies

### Image Optimization
- All images use `next/image`
- Responsive srcset generation
- Blur placeholder support
- Automatic format conversion (WebP)

### Bundle Optimization
- Tree-shaking enabled
- Unused CSS purged
- Font subsetting
- Minimal JavaScript on first load

### Caching Strategy
- Static assets with long cache headers
- Tool pages: on-demand generation
- API responses: cache with SWR (when needed)

## File Upload & Conversion Flow

1. **Upload**: User selects/drags files
2. **Validation**: File type and size checked
3. **Initialization**: Progress state created
4. **Processing**: Simulated conversion
5. **Progress**: Real-time UI updates
6. **Completion**: Download button appears
7. **Cleanup**: Files stored in browser state only

## Tool Page Template

Each tool follows this structure:

```
Tool Page
├── Header (site-wide)
├── Hero Section
│   ├── Title
│   └── Description
├── Content Area
│   ├── FileUpload
│   ├── Settings (optional)
│   ├── ConversionProgress
│   └── Info Tabs (Features, Guide, FAQ)
└── Footer (site-wide)
```

## API Integration (Future)

Prepared for backend integration:
- REST API endpoints for conversion
- File streaming support
- Progress webhooks
- Error handling patterns

## Security Considerations

**Current (MVP):**
- No authentication required
- Client-side processing only
- No data persistence

**Future Implementation:**
- HTTPS enforcement
- File size limits
- Rate limiting
- CORS configuration
- Data retention policies
- User authentication

## Deployment

### Cloud-Agnostic Design
- No vendor lock-in features
- Docker-ready architecture
- Standard Node.js API
- Stateless design

### Environment Variables
- `NEXT_PUBLIC_*` for client-side config
- Server-side secrets in deployment
- Development/staging/production configs

## Phase Roadmap

### Phase 1: MVP (Complete)
- Core UI/UX
- File upload mechanics
- Progress visualization
- 6+ tool pages
- Mobile responsiveness
- SEO foundation

### Phase 2: Monetization
- Authentication system
- User accounts
- Premium features
- Usage analytics
- Email integration
- Ads placement

### Phase 3: Enterprise
- Batch processing APIs
- Rate limiting
- SSO integration
- Advanced analytics
- White-label options
- Multi-tenant support

## Development Guidelines

### Code Style
- TypeScript for type safety
- ESLint + Prettier configured
- Component-first architecture
- Utility-first CSS (Tailwind)

### Testing Strategy
- Component unit tests
- Integration tests for workflows
- E2E tests for critical paths
- Performance monitoring

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Monitoring & Analytics (Future)

- Core Web Vitals tracking
- Error tracking with Sentry
- User behavior analytics
- Conversion funnel tracking
- Performance monitoring

## Contributing

### Code Standards
- Semantic HTML
- ARIA labels for accessibility
- Mobile-first responsive design
- Performance budgets
- Component documentation

### Commit Messages
```
type(scope): description

[body]

[footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `perf`

## License

MIT - See LICENSE file

## Support

For issues or questions:
- GitHub Issues
- Email: support@iconvertnow.com
- Documentation: /docs
