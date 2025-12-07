import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import AnalyticsOverviewPage from '@/modules/analytics/views/AnalyticsOverviewPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useAnalyticsStore } from '@/stores/analyticsStore'

describe('AnalyticsOverviewPage', () => {
  it('renders kpi list', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(AnalyticsOverviewPage, { pinia })
    const analyticsStore = useAnalyticsStore()
    analyticsStore.load = vi.fn()
    analyticsStore.salesTrend = { labels: ['Q1'], values: [100] }
    analyticsStore.segmentShare = [{ label: 'Enterprise', value: 50, color: 'primary' }]
    analyticsStore.kpis = [{ title: '平均契約金額', value: '¥885,000', icon: 'mdi-finance', color: 'primary' }]
    analyticsStore.alerts = [{ title: '在庫補充が必要です', message: 'test', type: 'warning' }]

    await nextTick()

    expect(getByText('分析レポート')).toBeInTheDocument()
    expect(getByText('平均契約金額')).toBeInTheDocument()
  })
})



