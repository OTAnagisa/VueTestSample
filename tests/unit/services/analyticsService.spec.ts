import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  fetchSalesTrend,
  fetchSegmentShare,
  fetchKpis,
  fetchAlerts,
} from '@/services/analyticsService'
import { httpClient } from '@/services/httpClient'
import {
  salesTrendDemo,
  segmentShareDemo,
  kpisDemo,
  alertsDemo,
} from '@/data/analyticsDemo'
import type { TrendSeries, SegmentShare, KpiItem, AlertItem } from '@/types/analytics'

describe('analyticsService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('fetchSalesTrend', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchSalesTrend()

      expect(result).toEqual(salesTrendDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockTrend: TrendSeries = { labels: ['Jan', 'Feb'], values: [100, 200] }

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockTrend)

      const result = await fetchSalesTrend()

      expect(result).toEqual(mockTrend)
      expect(httpClient.get).toHaveBeenCalledWith('/analytics/sales-trend')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchSalesTrend()).rejects.toThrow('Network error')
    })
  })

  describe('fetchSegmentShare', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchSegmentShare()

      expect(result).toEqual(segmentShareDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockShare: SegmentShare[] = [{ label: 'A', value: 50, color: 'primary' }]

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockShare)

      const result = await fetchSegmentShare()

      expect(result).toEqual(mockShare)
      expect(httpClient.get).toHaveBeenCalledWith('/analytics/segment-share')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchSegmentShare()).rejects.toThrow('Network error')
    })
  })

  describe('fetchKpis', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchKpis()

      expect(result).toEqual(kpisDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockKpis: KpiItem[] = [
        { title: 'Revenue', value: '¥1000', icon: 'mdi-finance', color: 'primary' },
      ]

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockKpis)

      const result = await fetchKpis()

      expect(result).toEqual(mockKpis)
      expect(httpClient.get).toHaveBeenCalledWith('/analytics/kpis')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchKpis()).rejects.toThrow('Network error')
    })
  })

  describe('fetchAlerts', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchAlerts()

      expect(result).toEqual(alertsDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockAlerts: AlertItem[] = [
        { title: 'Alert', message: 'Test alert', type: 'warning' },
      ]

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockAlerts)

      const result = await fetchAlerts()

      expect(result).toEqual(mockAlerts)
      expect(httpClient.get).toHaveBeenCalledWith('/analytics/alerts')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchAlerts()).rejects.toThrow('Network error')
    })
  })
})
