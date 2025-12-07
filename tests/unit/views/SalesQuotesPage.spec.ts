import { describe, it, expect } from 'vitest'
import SalesQuotesPage from '@/modules/sales/views/SalesQuotesPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('SalesQuotesPage', () => {
  it('renders quotes summary cards', () => {
    const { getByText } = renderWithPlugins(SalesQuotesPage)
    expect(getByText('今月の見積総額')).toBeInTheDocument()
    expect(getByText('受注転換率')).toBeInTheDocument()
  })
})



