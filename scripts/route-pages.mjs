// GitHub Pages answers 404 for /pricing because only index.html exists; the app still renders it from 404.html,
// but search engines and link checkers see a missing page. A copy named pricing.html makes /pricing answer 200.
import { copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// Every path in src/router/index.js except '/' and the catch-all (a test keeps the two lists equal).
export const ROUTES = ['pricing', 'download', 'privacy', 'terms']

export function writeRoutePages(dist = 'dist', routes = ROUTES) {
  for (const route of routes) copyFileSync(join(dist, 'index.html'), join(dist, `${route}.html`))
  return routes.map((route) => `${route}.html`)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(`Route pages: ${writeRoutePages().join(', ')}`)
}
