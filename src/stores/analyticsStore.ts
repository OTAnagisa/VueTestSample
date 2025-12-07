import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchAlerts, fetchKpis, fetchSalesTrend, fetchSegmentShare } from '@/services/analyticsService'
import type { AlertItem, KpiItem, SegmentShare, TrendSeries } from '@/types/analytics'

export const useAnalyticsStore = defineStore('analytics', () => {
  const salesTrend = ref<TrendSeries | null>(null)
  const segmentShare = ref<SegmentShare[]>([])
  const kpis = ref<KpiItem[]>([])
  const alerts = ref<AlertItem[]>([])

  const isLoading = ref(false)

  const load = async () => {
    if (isLoading.value) return

    isLoading.value = true
    try {
      const [trend, share, kpiItems, alertItems] = await Promise.all([
        fetchSalesTrend(),
        fetchSegmentShare(),
        fetchKpis(),
        fetchAlerts(),
      ])

      salesTrend.value = trend
      segmentShare.value = share
      kpis.value = kpiItems
      alerts.value = alertItems
    } finally {
      isLoading.value = false
    }
  }

  return {
    salesTrend,
    segmentShare,
    kpis,
    alerts,
    isLoading,
    load,
  }
})

