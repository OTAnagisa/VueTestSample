import { describe, it, expect } from 'vitest'
import CustomerSupportPage from '@/modules/customers/views/CustomerSupportPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('CustomerSupportPage', () => {
  it('renders support ticket filters', () => {
    const { getByLabelText, getByText } = renderWithPlugins(CustomerSupportPage)
    expect(getByLabelText('ステータス')).toBeInTheDocument()
    expect(getByText('案件を登録')).toBeInTheDocument()
  })
})



