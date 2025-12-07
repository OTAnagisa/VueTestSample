import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchSalesOrders, fetchSalesQuotes } from '@/services/salesService'
import type { SalesOrder, SalesOrderFilter, SalesQuote } from '@/types/sales'

export const useSalesStore = defineStore('sales', () => {
  const orders = ref<SalesOrder[]>([])
  const quotes = ref<SalesQuote[]>([])
  const isLoadingOrders = ref(false)
  const isLoadingQuotes = ref(false)
  const lastFilter = ref<SalesOrderFilter | undefined>()

  const loadOrders = async (filter?: SalesOrderFilter) => {
    if (isLoadingOrders.value) return

    isLoadingOrders.value = true
    try {
      orders.value = await fetchSalesOrders(filter)
      lastFilter.value = filter
    } finally {
      isLoadingOrders.value = false
    }
  }

  const loadQuotes = async () => {
    if (isLoadingQuotes.value) return

    isLoadingQuotes.value = true
    try {
      quotes.value = await fetchSalesQuotes()
    } finally {
      isLoadingQuotes.value = false
    }
  }

  const statusCounts = computed(() =>
    orders.value.reduce<Record<string, number>>((acc, order) => {
      acc[order.status] = (acc[order.status] ?? 0) + 1
      return acc
    }, {}),
  )

  const resetFilters = () => {
    lastFilter.value = undefined
  }

  return {
    orders,
    quotes,
    isLoadingOrders,
    isLoadingQuotes,
    lastFilter,
    loadOrders,
    loadQuotes,
    statusCounts,
    resetFilters,
  }
})

