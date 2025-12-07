import { describe, it, expect } from 'vitest'
import InventoryLayout from '@/modules/inventory/views/InventoryLayout.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('InventoryLayout', () => {
  it('renders inventory layout header', () => {
    const { getByText } = renderWithPlugins(InventoryLayout)
    expect(getByText('在庫管理')).toBeInTheDocument()
    expect(getByText('倉庫を追加')).toBeInTheDocument()
  })
})



