import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { setLang } from '../i18n.js'
import StockBoard from './StockBoard.vue'

const press = (wrapper, label) => wrapper.find(`button[aria-label="${label}"]`).trigger('click')

describe('stock board demo', () => {
  beforeEach(() => setLang('en'))

  it('logs movements, raises the low-stock alert and updates the totals', async () => {
    const wrapper = mount(StockBoard)
    const milkRow = () => wrapper.findAll('tbody tr')[1]
    expect(milkRow().classes()).not.toContain('board-row-low')
    expect(wrapper.text()).toContain('0 below minimum')

    await press(wrapper, 'Withdraw 1 Milk 1 L')
    await press(wrapper, 'Withdraw 1 Milk 1 L')
    expect(milkRow().classes()).toContain('board-row-low')
    expect(milkRow().text()).toContain('Low')
    expect(wrapper.find('[role="status"]').text()).toBe('Milk 1 L is below its minimum of 8.')
    expect(wrapper.findAll('.board-log li').map((li) => li.text())).toEqual(['-1 Milk 1 L (now 7)', '-1 Milk 1 L (now 8)'])
    expect(wrapper.text()).toContain('1 below minimum')

    await press(wrapper, 'Add 20 Paper cups')
    expect(wrapper.findAll('.board-log li')[0].text()).toBe('+20 Paper cups (now 260)')
    expect(wrapper.findAll('.board-log li')[0].classes()).toContain('in')

    await wrapper.find('.board-foot button').trigger('click')
    expect(wrapper.findAll('.board-log li')).toHaveLength(0)
    expect(milkRow().classes()).not.toContain('board-row-low')
  })

  it('cannot withdraw more than is on the shelf', async () => {
    const wrapper = mount(StockBoard)
    for (let i = 0; i < 4; i++) await press(wrapper, 'Withdraw 1 Sugar 1 kg')
    expect(wrapper.find('button[aria-label="Withdraw 1 Sugar 1 kg"]').attributes('disabled')).toBeDefined()
  })

  it('speaks the visitor\'s language', async () => {
    setLang('es')
    const wrapper = mount(StockBoard)
    expect(wrapper.text()).toContain('Leche 1 L')
    expect(wrapper.text()).toContain('Historial de movimientos')
  })
})
