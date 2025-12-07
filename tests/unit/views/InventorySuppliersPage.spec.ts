import { describe, it, expect } from 'vitest'
import InventorySuppliersPage from '@/modules/inventory/views/InventorySuppliersPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('InventorySuppliersPage', () => {
  it('renders supplier filters', () => {
    const { getByLabelText, getByText } = renderWithPlugins(InventorySuppliersPage)
    expect(getByLabelText('地域')).toBeInTheDocument()
    expect(getByText('仕入先を追加')).toBeInTheDocument()
  })
})



