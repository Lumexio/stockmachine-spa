import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setLang } from '../i18n.js'
import PricingPage from './PricingPage.vue'

describe('pricing page', () => {
  beforeEach(() => setLang('en'))

  it('shows the same prices and limits the backend enforces', () => {
    const text = mount(PricingPage).text()
    for (const price of ['$0', '$5', '$9', '$15', '$25']) expect(text).toContain(price)
    for (const limit of ['Up to 100 products', 'Up to 1,000 products', 'Up to 5,000 products', '3 locations', '1 user', 'Up to 10 accounts on Team', 'Up to 50 accounts on Team', 'PDF reports']) {
      expect(text).toContain(limit)
    }
  })

  it('sends each plan to the matching sign-up or checkout step in the web app', () => {
    const links = mount(PricingPage).findAll('.plan-buttons a').map((a) => a.attributes('href'))
    expect(links).toEqual([
      'https://app.stockmachine.online/register',
      'https://app.stockmachine.online/profile?plan=pro&type=individual',
      'https://app.stockmachine.online/profile?plan=pro&type=team',
      'https://app.stockmachine.online/profile?plan=max&type=individual',
      'https://app.stockmachine.online/profile?plan=max&type=team',
    ])
  })

  it('shows yearly prices at ten months and sends the yearly choice to checkout', async () => {
    const page = mount(PricingPage)
    await page.findAll('.billing-switch button')[1].trigger('click')
    const text = page.text()
    for (const price of ['$50', '$90', '$150', '$250', '/year']) expect(text).toContain(price)
    const links = page.findAll('.plan-buttons a').map((a) => a.attributes('href'))
    expect(links[1]).toBe('https://app.stockmachine.online/profile?plan=pro&type=individual&interval=year')
    expect(links[0]).toBe('https://app.stockmachine.online/register')
  })
})
