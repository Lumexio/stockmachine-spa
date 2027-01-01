import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setLang } from '../i18n.js'
import HomePage from './HomePage.vue'

const stubs = { RouterLink: { template: '<a><slot /></a>' }, StockBoard: true }

describe('home page', () => {
  beforeEach(() => setLang('en'))

  it('tells restaurants that Pro and Max work with MerchantGo, and links to it', () => {
    const section = mount(HomePage, { global: { stubs } }).find('[aria-labelledby="merchantgo-title"]')
    expect(section.text()).toContain('connect the MerchantGo register')
    expect(section.find('a').attributes('href')).toBe('https://merchantgo.store')
  })
})
