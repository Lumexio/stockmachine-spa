import { describe, it, expect } from 'vitest'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { ROUTES, writeRoutePages } from './route-pages.mjs'
import router from '../src/router/index.js'

describe('route pages', () => {
  it('writes a copy of the app page for each route, so GitHub Pages answers 200', () => {
    const dist = mkdtempSync(join(tmpdir(), 'route-pages-'))
    writeFileSync(join(dist, 'index.html'), '<div id="app"></div>')
    expect(writeRoutePages(dist)).toEqual(['pricing.html', 'download.html', 'privacy.html', 'terms.html'])
    expect(readFileSync(join(dist, 'privacy.html'), 'utf8')).toBe('<div id="app"></div>')
  })

  it('covers every page the router has', () => {
    const paths = router.getRoutes().map((route) => route.path).filter((path) => path !== '/' && !path.includes(':'))
    expect([...paths].sort()).toEqual([...ROUTES].map((route) => `/${route}`).sort())
  })
})
