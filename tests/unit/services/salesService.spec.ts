import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchSalesOrders, fetchSalesQuotes } from '@/services/salesService'
import { httpClient } from '@/services/httpClient'
import { salesOrdersDemo, salesQuotesDemo } from '@/data/salesDemo'
import type { SalesOrder, SalesOrderFilter, SalesQuote } from '@/types/sales'

describe('salesService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('fetchSalesOrders', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchSalesOrders()

      expect(result).toEqual(salesOrdersDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      import.meta.env.VITE_API_BASE_URL = 'https://api.example.com'
      const mockOrders: SalesOrder[] = [
        {
          id: '1',
          orderNumber: 'SO-001',
          customer: 'A社',
          status: '新規',
          total: 100000,
          expectedDelivery: '2024-01-01',
          salesRep: '田中',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockOrders)

      const result = await fetchSalesOrders()

      expect(result).toEqual(mockOrders)
      expect(httpClient.get).toHaveBeenCalledWith('/sales/orders', { query: undefined })
    })

    it('passes filter as query parameters', async () => {
      import.meta.env.VITE_API_BASE_URL = 'https://api.example.com'
      const filter: SalesOrderFilter = { keyword: 'A社', status: '新規', salesRep: '田中' }
      const mockOrders: SalesOrder[] = []

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockOrders)

      await fetchSalesOrders(filter)

      expect(httpClient.get).toHaveBeenCalledWith('/sales/orders', {
        query: {
          keyword: 'A社',
          status: '新規',
          salesRep: '田中',
        },
      })
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchSalesOrders()).rejects.toThrow('Network error')
    })

    it('uses MSW when VITE_USE_MSW is true', async () => {
      vi.stubEnv('VITE_USE_MSW', 'true')
      vi.stubEnv('VITE_API_BASE_URL', '')
      const mockOrders: SalesOrder[] = []

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockOrders)

      await fetchSalesOrders()

      expect(httpClient.get).toHaveBeenCalled()
    })
  })

  describe('fetchSalesQuotes', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchSalesQuotes()

      expect(result).toEqual(salesQuotesDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockQuotes: SalesQuote[] = [
        {
          id: '1',
          quoteNumber: 'QT-001',
          customer: 'B社',
          status: '承認待ち',
          total: 50000,
          validUntil: '2024-02-01',
          salesRep: '佐藤',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockQuotes)

      const result = await fetchSalesQuotes()

      expect(result).toEqual(mockQuotes)
      expect(httpClient.get).toHaveBeenCalledWith('/sales/quotes')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchSalesQuotes()).rejects.toThrow('Network error')
    })
  })
})

