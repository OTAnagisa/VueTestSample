import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import DashboardOverview from '@/modules/dashboard/views/DashboardOverview.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useSalesStore } from '@/stores/salesStore'
import { useCustomersStore } from '@/stores/customersStore'
import { useInventoryStore } from '@/stores/inventoryStore'
import { useAnalyticsStore } from '@/stores/analyticsStore'

describe('DashboardOverview', () => {
  it('renders summary cards based on store data', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(DashboardOverview, { pinia })

    const salesStore = useSalesStore()
    salesStore.loadOrders = vi.fn()
    salesStore.orders = [
      { id: '1', orderNumber: 'SO-1', customer: 'A社', status: '新規', total: 100000, expectedDelivery: '2024-01-01', salesRep: '田中', createdAt: '', updatedAt: '' },
    ]

    const customersStore = useCustomersStore()
    customersStore.loadSupportTickets = vi.fn()
    customersStore.supportTickets = [
      { id: '1', title: '問い合わせ', customer: 'A社', description: '', owner: '', priority: '高', status: '対応中', updatedAt: '', createdAt: '' },
    ]

    const inventoryStore = useInventoryStore()
    inventoryStore.loadProducts = vi.fn()
    inventoryStore.products = [
      {
        sku: 'SKU-1',
        name: '商品1',
        category: 'カテゴリ',
        stockStatus: '安定',
        stockLevel: 50,
        reorderPoint: 10,
        leadTime: 5,
        restockSchedule: [],
        forecast: { labels: [], values: [] },
      },
    ]

    const analyticsStore = useAnalyticsStore()
    analyticsStore.load = vi.fn()
    analyticsStore.kpis = [
      { title: '平均契約金額', value: '¥885,000', icon: 'mdi-finance', color: 'primary' },
    ]

    await nextTick()

    expect(getByText('ダッシュボード')).toBeInTheDocument()
    expect(getByText('受注件数')).toBeInTheDocument()
  })
})



