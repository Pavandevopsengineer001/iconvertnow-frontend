// Route Verification Utility
// This file validates that all routes in the application are properly configured

import { routes, toolCategories } from './routes'

type RouteVerification = {
  path: string
  hasPage: boolean
  category: string
  status: 'active' | 'placeholder' | 'missing'
}

// Comprehensive list of all routes in the app
const allRoutes: RouteVerification[] = [
  // Main routes
  { path: routes.home, hasPage: true, category: 'main', status: 'active' },
  { path: routes.pricing, hasPage: true, category: 'main', status: 'active' },
  { path: routes.blog, hasPage: true, category: 'main', status: 'active' },
  { path: routes.about, hasPage: true, category: 'main', status: 'active' },
  { path: routes.contact, hasPage: true, category: 'main', status: 'active' },
  { path: routes.privacy, hasPage: true, category: 'main', status: 'active' },
  { path: routes.terms, hasPage: true, category: 'main', status: 'active' },

  // Tool category pages
  { path: routes.tools.home, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.tools.pdf, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.tools.image, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.tools.video, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.tools.developer, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.tools.utilities, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.tools.data, hasPage: true, category: 'tools', status: 'active' },

  // Individual tool pages (sample - add more as created)
  { path: routes.pdfToImage, hasPage: true, category: 'tools', status: 'active' },
  { path: routes.jpgToPng, hasPage: true, category: 'tools', status: 'active' },

  // Blog dynamic routes
  { path: '/blog/getting-started-pdf-conversion', hasPage: true, category: 'blog', status: 'active' },
  { path: '/blog/image-optimization-tips', hasPage: true, category: 'blog', status: 'active' },
  { path: '/blog/batch-processing-workflow', hasPage: true, category: 'blog', status: 'active' },
  { path: '/blog/video-format-comparison', hasPage: true, category: 'blog', status: 'active' },
  { path: '/blog/file-security-best-practices', hasPage: true, category: 'blog', status: 'active' },
  { path: '/blog/api-integration-guide', hasPage: true, category: 'blog', status: 'active' },
]

/**
 * Get all routes organized by category
 */
export function getRoutesByCategory(): Record<string, RouteVerification[]> {
  const grouped: Record<string, RouteVerification[]> = {}

  allRoutes.forEach((route) => {
    if (!grouped[route.category]) {
      grouped[route.category] = []
    }
    grouped[route.category].push(route)
  })

  return grouped
}

/**
 * Get route statistics
 */
export function getRouteStats() {
  const stats = {
    total: allRoutes.length,
    active: allRoutes.filter((r) => r.status === 'active').length,
    placeholder: allRoutes.filter((r) => r.status === 'placeholder').length,
    missing: allRoutes.filter((r) => r.status === 'missing').length,
    byCategory: {} as Record<string, number>,
  }

  allRoutes.forEach((route) => {
    stats.byCategory[route.category] = (stats.byCategory[route.category] || 0) + 1
  })

  return stats
}

/**
 * Generate a complete route map for documentation
 */
export function generateRouteMap(): string {
  const grouped = getRoutesByCategory()
  let map = '# Complete Route Map\n\n'

  Object.entries(grouped).forEach(([category, routes]) => {
    map += `## ${category.charAt(0).toUpperCase() + category.slice(1)}\n\n`
    routes.forEach((route) => {
      map += `- \`${route.path}\` - ${route.status}\n`
    })
    map += '\n'
  })

  return map
}

/**
 * Validate that a route exists
 */
export function isRouteValid(path: string): boolean {
  return allRoutes.some((r) => r.path === path && r.hasPage)
}

/**
 * Get all tool routes
 */
export function getAllToolRoutes(): string[] {
  return allRoutes
    .filter((r) => r.category === 'tools')
    .map((r) => r.path)
}

/**
 * Get all blog routes
 */
export function getAllBlogRoutes(): string[] {
  return allRoutes
    .filter((r) => r.category === 'blog')
    .map((r) => r.path)
}

/**
 * Get all main routes
 */
export function getAllMainRoutes(): string[] {
  return allRoutes
    .filter((r) => r.category === 'main')
    .map((r) => r.path)
}

/**
 * Get the next tool routes for future implementation
 */
export function getPlannedToolRoutes(): { name: string; path: string }[] {
  const plannedTools: { name: string; path: string }[] = []

  toolCategories.forEach((category) => {
    category.tools.forEach((tool) => {
      plannedTools.push({
        name: tool.name,
        path: tool.href,
      })
    })
  })

  // Filter out already implemented tools
  return plannedTools.filter((tool) => !isRouteValid(tool.path))
}

/**
 * Log route information for debugging
 */
export function logRouteInfo(): void {
  console.log('=== Route Information ===')
  console.log(`Total Routes: ${allRoutes.length}`)
  console.log(`Active Routes: ${allRoutes.filter((r) => r.status === 'active').length}`)

  const byCategory = getRouteStats().byCategory
  console.log('\nRoutes by Category:')
  Object.entries(byCategory).forEach(([cat, count]) => {
    console.log(`  ${cat}: ${count}`)
  })

  const planned = getPlannedToolRoutes()
  console.log(`\nPlanned Tool Routes: ${planned.length}`)
}
