import { describe, it, expect } from 'vitest'
import CustomersLayout from '@/modules/customers/views/CustomersLayout.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('CustomersLayout', () => {
  it('renders customer layout header', () => {
    const { getByText } = renderWithPlugins(CustomersLayout)
    expect(getByText('顧客管理')).toBeInTheDocument()
    expect(getByText('顧客を追加')).toBeInTheDocument()
  })
})



