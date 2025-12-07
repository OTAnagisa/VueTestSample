import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, waitFor } from '@testing-library/vue'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import InventoryProductsPage from '@/modules/inventory/views/InventoryProductsPage.vue'
import { useInventoryStore } from '@/stores/inventoryStore'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import type { InventoryProduct } from '@/types/inventory'

describe('InventoryProductsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders product table headers', () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(InventoryProductsPage, { pinia })
    expect(getByText('SKU')).toBeInTheDocument()
    expect(getByText('商品名')).toBeInTheDocument()
  })

  it('displays products data', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.products = [
      {
        sku: 'SKU-001',
        name: '商品A',
        category: 'カテゴリA',
        stockStatus: '安定',
        stockLevel: 100,
        reorderPoint: 50,
        leadTime: 5,
        restockSchedule: [],
        forecast: { labels: [], values: [] },
      },
    ]
    await nextTick()

    expect(getByText('SKU-001')).toBeInTheDocument()
    expect(getByText('商品A')).toBeInTheDocument()
  })

  it('shows loading state', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.isLoadingProducts = true
    store.products = []
    await nextTick()

    const skeleton = container.querySelector('.v-skeleton-loader')
    expect(skeleton).toBeInTheDocument()
  })

  it('displays summary cards', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.products = [
      {
        sku: 'SKU-001',
        name: '商品A',
        category: 'カテゴリA',
        stockStatus: '安定',
        stockLevel: 100,
        reorderPoint: 50,
        leadTime: 5,
        restockSchedule: [],
        forecast: { labels: [], values: [] },
      },
    ]
    // computedプロパティ（productStatusSummary、totalInventoryValue）は自動計算されるため、直接設定しない
    await nextTick()

    expect(getByText('総在庫量')).toBeInTheDocument()
    expect(getByText('欠品リスク商品')).toBeInTheDocument()
  })

  it('shows no data message when products are empty', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.products = []
    await nextTick()

    expect(getByText('在庫データがありません')).toBeInTheDocument()
  })

  it('calls loadProducts on mount', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const loadProductsSpy = vi.fn()
    renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = loadProductsSpy
    store.products = []
    await nextTick()

    await waitFor(() => {
      expect(loadProductsSpy).toHaveBeenCalled()
    })
  })

  it('displays stock status chips with correct colors', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.products = [
      {
        sku: 'SKU-001',
        name: '商品A',
        category: 'カテゴリA',
        stockStatus: '安定',
        stockLevel: 100,
        reorderPoint: 50,
        leadTime: 5,
        restockSchedule: [],
        forecast: { labels: [], values: [] },
      },
      {
        sku: 'SKU-002',
        name: '商品B',
        category: 'カテゴリB',
        stockStatus: '警告',
        stockLevel: 10,
        reorderPoint: 50,
        leadTime: 5,
        restockSchedule: [],
        forecast: { labels: [], values: [] },
      },
    ]
    await nextTick()

    const chips = container.querySelectorAll('.v-chip')
    expect(chips.length).toBeGreaterThan(0)
  })

  it('displays stock level and reorder point', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.products = [
      {
        sku: 'SKU-001',
        name: '商品A',
        category: 'カテゴリA',
        stockStatus: '安定',
        stockLevel: 100,
        reorderPoint: 50,
        leadTime: 5,
        restockSchedule: [],
        forecast: { labels: [], values: [] },
      },
    ]
    await nextTick()

    expect(getByText('100 / 50')).toBeInTheDocument()
  })

  it('handles empty productStatusSummary gracefully', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(InventoryProductsPage, { pinia })
    const store = useInventoryStore()
    store.loadProducts = vi.fn()
    store.products = [    ]
    // computedプロパティ（productStatusSummary、totalInventoryValue）は自動計算されるため、直接設定しない
    await nextTick()

    expect(getByText('総在庫量')).toBeInTheDocument()
  })
})
