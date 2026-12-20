import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setLang } from '../i18n.js'
import PricingPage from './PricingPage.vue'

describe('pricing page', () => {
  beforeEach(() => setLang('en'))

  it('shows the same prices and limits the backend enforces', () => {
    const text = mount(PricingPage).text()
    for (const price of ['$0', '$4', '$7', '$11.99', '$19.99']) expect(text).toContain(price)
    for (const limit of ['Up to 50 products', 'Up to 150 products', 'Up to 500 products', '1 user', 'Up to 15 accounts on Team', 'Up to 50 accounts on Team', 'PDF reports']) {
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
})
