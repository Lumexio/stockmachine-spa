import { describe, it, expect } from 'vitest'
import { routes } from './index.js'

describe('routes', () => {
  it('keeps the public paths that links and search results point to', () => {
    expect(routes.map((route) => route.path)).toEqual(['/', '/pricing', '/download', '/privacy', '/terms', '/:pathMatch(.*)*'])
    expect(routes.at(-1).redirect).toBe('/')
  })
})
