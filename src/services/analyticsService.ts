import { httpClient } from './httpClient'
import { alertsDemo, kpisDemo, salesTrendDemo, segmentShareDemo } from '@/data/analyticsDemo'
import type { AlertItem, KpiItem, SegmentShare, TrendSeries } from '@/types/analytics'

const shouldUseDemo = () =>
  import.meta.env.VITE_USE_MSW !== 'true' && !import.meta.env.VITE_API_BASE_URL

export async function fetchSalesTrend(): Promise<TrendSeries> {
  if (shouldUseDemo()) {
    return Promise.resolve(salesTrendDemo)
  }

  return httpClient.get<TrendSeries>('/analytics/sales-trend')
}

export async function fetchSegmentShare(): Promise<SegmentShare[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(segmentShareDemo)
  }

  return httpClient.get<SegmentShare[]>('/analytics/segment-share')
}

export async function fetchKpis(): Promise<KpiItem[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(kpisDemo)
  }

  return httpClient.get<KpiItem[]>('/analytics/kpis')
}

export async function fetchAlerts(): Promise<AlertItem[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(alertsDemo)
  }

  return httpClient.get<AlertItem[]>('/analytics/alerts')
}

