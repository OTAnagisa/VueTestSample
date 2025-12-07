import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAnalyticsStore } from '@/stores/analyticsStore'
import * as analyticsService from '@/services/analyticsService'
import type { TrendSeries, SegmentShare, KpiItem, AlertItem } from '@/types/analytics'

describe('analyticsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('load', () => {
    it('loads all analytics data successfully', async () => {
      const store = useAnalyticsStore()
      const mockTrend: TrendSeries = { labels: ['Jan', 'Feb'], datasets: [{ label: 'Sales', data: [100, 200] }] }
      const mockShare: SegmentShare[] = [{ segment: 'A', value: 50 }]
      const mockKpis: KpiItem[] = [{ label: 'Revenue', value: 1000, change: 10 }]
      const mockAlerts: AlertItem[] = [{ id: '1', message: 'Alert', severity: 'warning' }]

      vi.spyOn(analyticsService, 'fetchSalesTrend').mockResolvedValue(mockTrend)
      vi.spyOn(analyticsService, 'fetchSegmentShare').mockResolvedValue(mockShare)
      vi.spyOn(analyticsService, 'fetchKpis').mockResolvedValue(mockKpis)
      vi.spyOn(analyticsService, 'fetchAlerts').mockResolvedValue(mockAlerts)

      await store.load()

      expect(store.salesTrend).toEqual(mockTrend)
      expect(store.segmentShare).toEqual(mockShare)
      expect(store.kpis).toEqual(mockKpis)
      expect(store.alerts).toEqual(mockAlerts)
      expect(store.isLoading).toBe(false)
    })

    it('sets loading state correctly', async () => {
      const store = useAnalyticsStore()
      let resolveTrend: (value: TrendSeries) => void
      let resolveShare: (value: SegmentShare[]) => void
      let resolveKpis: (value: KpiItem[]) => void
      let resolveAlerts: (value: AlertItem[]) => void

      const trendPromise = new Promise<TrendSeries>((resolve) => {
        resolveTrend = resolve
      })
      const sharePromise = new Promise<SegmentShare[]>((resolve) => {
        resolveShare = resolve
      })
      const kpisPromise = new Promise<KpiItem[]>((resolve) => {
        resolveKpis = resolve
      })
      const alertsPromise = new Promise<AlertItem[]>((resolve) => {
        resolveAlerts = resolve
      })

      vi.spyOn(analyticsService, 'fetchSalesTrend').mockReturnValue(trendPromise)
      vi.spyOn(analyticsService, 'fetchSegmentShare').mockReturnValue(sharePromise)
      vi.spyOn(analyticsService, 'fetchKpis').mockReturnValue(kpisPromise)
      vi.spyOn(analyticsService, 'fetchAlerts').mockReturnValue(alertsPromise)

      const loadPromise = store.load()
      expect(store.isLoading).toBe(true)

      resolveTrend!({ labels: [], datasets: [] })
      resolveShare!([])
      resolveKpis!([])
      resolveAlerts!([])
      await loadPromise

      expect(store.isLoading).toBe(false)
    })

    it('prevents concurrent loading', async () => {
      const store = useAnalyticsStore()
      const mockTrend: TrendSeries = { labels: [], datasets: [] }
      const mockShare: SegmentShare[] = []
      const mockKpis: KpiItem[] = []
      const mockAlerts: AlertItem[] = []

      vi.spyOn(analyticsService, 'fetchSalesTrend').mockResolvedValue(mockTrend)
      vi.spyOn(analyticsService, 'fetchSegmentShare').mockResolvedValue(mockShare)
      vi.spyOn(analyticsService, 'fetchKpis').mockResolvedValue(mockKpis)
      vi.spyOn(analyticsService, 'fetchAlerts').mockResolvedValue(mockAlerts)

      store.load()
      store.load()

      expect(analyticsService.fetchSalesTrend).toHaveBeenCalledOnce()
      expect(analyticsService.fetchSegmentShare).toHaveBeenCalledOnce()
      expect(analyticsService.fetchKpis).toHaveBeenCalledOnce()
      expect(analyticsService.fetchAlerts).toHaveBeenCalledOnce()
    })

    it('handles errors gracefully', async () => {
      const store = useAnalyticsStore()
      const error = new Error('Network error')

      vi.spyOn(analyticsService, 'fetchSalesTrend').mockRejectedValue(error)
      vi.spyOn(analyticsService, 'fetchSegmentShare').mockResolvedValue([])
      vi.spyOn(analyticsService, 'fetchKpis').mockResolvedValue([])
      vi.spyOn(analyticsService, 'fetchAlerts').mockResolvedValue([])

      await expect(store.load()).rejects.toThrow('Network error')
      expect(store.isLoading).toBe(false)
    })
  })
})



