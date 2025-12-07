import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchInventoryProducts, fetchSuppliers } from '@/services/inventoryService'
import { httpClient } from '@/services/httpClient'
import { inventoryProductsDemo, suppliersDemo } from '@/data/inventoryDemo'
import type { InventoryProduct, Supplier } from '@/types/inventory'

describe('inventoryService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('fetchInventoryProducts', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchInventoryProducts()

      expect(result).toEqual(inventoryProductsDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockProducts: InventoryProduct[] = [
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

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockProducts)

      const result = await fetchInventoryProducts()

      expect(result).toEqual(mockProducts)
      expect(httpClient.get).toHaveBeenCalledWith('/inventory/products')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchInventoryProducts()).rejects.toThrow('Network error')
    })
  })

  describe('fetchSuppliers', () => {
    it('returns demo data when API is not configured', async () => {
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      const result = await fetchSuppliers()

      expect(result).toEqual(suppliersDemo)
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const mockSuppliers: Supplier[] = [
        {
          id: '1',
          name: '仕入先A',
          category: 'カテゴリA',
          region: '東日本',
          rating: 4.5,
          leadTime: 5,
          onTimeRate: 98,
          skus: ['SKU-001'],
        },
      ]

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockSuppliers)

      const result = await fetchSuppliers()

      expect(result).toEqual(mockSuppliers)
      expect(httpClient.get).toHaveBeenCalledWith('/inventory/suppliers')
    })

    it('handles API errors', async () => {
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(fetchSuppliers()).rejects.toThrow('Network error')
    })
  })
})

