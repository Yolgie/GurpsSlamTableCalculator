import {afterEach, describe, expect, it} from 'vitest'
import {enableAutoUnmount, mount, type VueWrapper} from '@vue/test-utils'
import SlamTableCalculator from './SlamTableCalculator.vue'

enableAutoUnmount(afterEach)

const DEFAULT_ROWS = [
  ['1-2', '1d-3'],
  ['3-4', '1d-2'],
  ['5-9', '1d-1'],
  ['10-14', '1d'],
  ['15-24', '2d'],
  ['25-34', '3d'],
  ['35-44', '4d']
]

const MIN_HP_ROWS = [
  ['1-24', '1d-3'],
  ['25-49', '1d-2'],
  ['50-99', '1d-1'],
  ['100-149', '1d']
]

function tableRows(wrapper: VueWrapper): string[][] {
  return wrapper.findAll('tbody tr').map(row => row.findAll('td').map(cell => cell.text()))
}

describe('SlamTableCalculator', () => {
  it('renders the complete default table at 10 HP', async () => {
    const wrapper = mount(SlamTableCalculator)
    await wrapper.vm.$nextTick()

    expect(wrapper.get<HTMLInputElement>('input[type="number"]').element.value).toBe('10')
    expect(tableRows(wrapper)).toEqual(DEFAULT_ROWS)
  })

  it('moves a speed into the next B371 damage tier at the exact cutoff', async () => {
    const wrapper = mount(SlamTableCalculator)
    const input = wrapper.get('input')

    await input.setValue(24)
    expect(tableRows(wrapper).slice(0, 4)).toEqual([
      ['1', '1d-3'],
      ['2', '1d-2'],
      ['3-4', '1d-1'],
      ['5-6', '1d']
    ])

    await input.setValue(25)
    expect(tableRows(wrapper).slice(0, 4)).toEqual([
      ['-', '1d-3'],
      ['1', '1d-2'],
      ['2-3', '1d-1'],
      ['4-5', '1d']
    ])
  })

  it('shows skipped tiers and every ordered speed and damage pair at 100 HP', async () => {
    const wrapper = mount(SlamTableCalculator)
    const input = wrapper.get('input')

    await input.setValue(100)
    expect(tableRows(wrapper)).toEqual([
      ['-', '1d-3'],
      ['-', '1d-2'],
      ['-', '1d-1'],
      ...Array.from({length: 35}, (_, index) => {
        const speed = String(index + 1)
        return [speed, `${speed}d`]
      })
    ])

    await input.setValue(10)
    expect(tableRows(wrapper)).toEqual(DEFAULT_ROWS)
  })

  it.each(['', '0', '-10'])('uses 1 HP for input %j', async (value) => {
    const wrapper = mount(SlamTableCalculator)
    const input = wrapper.get<HTMLInputElement>('input')

    await input.setValue(value)

    expect(input.element.value).toBe('1')
    expect(tableRows(wrapper)).toEqual(MIN_HP_ROWS)
  })

  it('rounds fractional HP to the nearest integer on change', async () => {
    const wrapper = mount(SlamTableCalculator)
    const input = wrapper.get<HTMLInputElement>('input')

    await input.setValue('24.5')

    expect(input.element.value).toBe('25')
    expect(tableRows(wrapper).slice(0, 2)).toEqual([['-', '1d-3'], ['1', '1d-2']])
  })

  it.each(['999', '1000'])('uses 999 HP for input %s', async (value) => {
    const wrapper = mount(SlamTableCalculator)
    const input = wrapper.get<HTMLInputElement>('input')

    await input.setValue(value)

    expect(input.element.value).toBe('999')
    const reachableRows = tableRows(wrapper).filter(([range]) => range !== '-')
    expect(reachableRows).toHaveLength(35)
    expect(reachableRows[0]).toEqual(['1', '10d'])
    expect(reachableRows[reachableRows.length - 1]).toEqual(['35', '350d'])
  })

  it('labels the HP input and identifies the table columns', async () => {
    const wrapper = mount(SlamTableCalculator)
    await wrapper.vm.$nextTick()

    expect(wrapper.get('label').text()).toBe('HP')
    expect(wrapper.get('label input').attributes('type')).toBe('number')
    expect(wrapper.get('table').attributes('aria-label')).toContain('damage')
    expect(wrapper.findAll('th').map(header => [header.text(), header.attributes('scope')])).toEqual([
      ['Speed Range', 'col'],
      ['Damage', 'col']
    ])
  })
})
