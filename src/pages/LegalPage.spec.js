import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { setLang } from '../i18n.js'
import { routes } from '../router/index.js'
import LegalPage from './LegalPage.vue'
import SiteFooter from '../components/SiteFooter.vue'

describe('legal pages', () => {
  beforeEach(() => setLang('en'))

  it('shows the privacy policy with the support address filled in', () => {
    const text = mount(LegalPage, { props: { page: 'privacy' } }).text()
    expect(text).toContain('Privacy Policy')
    expect(text).toContain('LFPDPPP')
    expect(text).toContain('support@stockmachine.online')
    expect(text).not.toContain('{email}')
  })

  it('names Google Fonts in every language', () => {
    for (const code of ['en', 'es', 'fr', 'ja', 'ru']) {
      setLang(code)
      expect(mount(LegalPage, { props: { page: 'privacy' } }).text(), code).toContain('Google Fonts')
    }
  })

  it('dates each document on its own', () => {
    expect(mount(LegalPage, { props: { page: 'privacy' } }).text()).toContain('December 30, 2026')
    expect(mount(LegalPage, { props: { page: 'terms' } }).text()).toContain('December 29, 2026')
  })

  it('shows the terms in the chosen language', () => {
    setLang('es')
    expect(mount(LegalPage, { props: { page: 'terms' } }).text()).toContain('Términos del servicio')
  })

  it('has routes for /privacy and /terms, linked from the footer', async () => {
    const router = createRouter({ history: createMemoryHistory(), routes })
    for (const path of ['/privacy', '/terms']) {
      await router.push(path)
      expect(router.currentRoute.value.path).toBe(path)
    }
    const footer = mount(SiteFooter, { global: { plugins: [router] } })
    const links = footer.findAll('a').map((a) => a.attributes('href'))
    expect(links).toContain('/privacy')
    expect(links).toContain('/terms')
  })
})
