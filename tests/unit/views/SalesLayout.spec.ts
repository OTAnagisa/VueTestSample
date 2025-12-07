import { describe, it, expect } from 'vitest'
import SalesLayout from '@/modules/sales/views/SalesLayout.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('SalesLayout', () => {
  it('renders actions for sales module', () => {
    const { getByText } = renderWithPlugins(SalesLayout)
    expect(getByText('販売管理')).toBeInTheDocument()
    expect(getByText('新規受注')).toBeInTheDocument()
  })
})



