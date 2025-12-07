import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useInventoryStore } from '@/stores/inventoryStore'
import * as inventoryService from '@/services/inventoryService'
import type { InventoryProduct, Supplier } from '@/types/inventory'

describe('inventoryStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('loadProducts', () => {
    it('loads products successfully', async () => {
      const store = useInventoryStore()
      const mockProducts: InventoryProduct[] = [
        {
          id: '1',
          sku: 'SKU-001',
          name: '商品A',
          stockLevel: 100,
          stockStatus: '安定',
          unitPrice: 1000,
          category: 'カテゴリA',
        },
      ]

      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockResolvedValue(mockProducts)

      await store.loadProducts()

      expect(store.products).toEqual(mockProducts)
      expect(store.isLoadingProducts).toBe(false)
    })

    it('sets loading state correctly', async () => {
      const store = useInventoryStore()
      let resolvePromise: (value: InventoryProduct[]) => void
      const promise = new Promise<InventoryProduct[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockReturnValue(promise)

      const loadPromise = store.loadProducts()
      expect(store.isLoadingProducts).toBe(true)

      resolvePromise!([])
      await loadPromise

      expect(store.isLoadingProducts).toBe(false)
    })

    it('prevents concurrent loading', async () => {
      const store = useInventoryStore()
      let resolvePromise: (value: InventoryProduct[]) => void
      const promise = new Promise<InventoryProduct[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockReturnValue(promise)

      store.loadProducts()
      store.loadProducts()

      expect(inventoryService.fetchInventoryProducts).toHaveBeenCalledOnce()

      resolvePromise!([])
      await promise
    })

    it('handles errors gracefully', async () => {
      const store = useInventoryStore()
      const error = new Error('Network error')

      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockRejectedValue(error)

      await expect(store.loadProducts()).rejects.toThrow('Network error')
      expect(store.isLoadingProducts).toBe(false)
    })
  })

  describe('loadSuppliers', () => {
    it('loads suppliers successfully', async () => {
      const store = useInventoryStore()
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

      vi.spyOn(inventoryService, 'fetchSuppliers').mockResolvedValue(mockSuppliers)

      await store.loadSuppliers()

      expect(store.suppliers).toEqual(mockSuppliers)
      expect(store.isLoadingSuppliers).toBe(false)
    })

    it('sets loading state correctly', async () => {
      const store = useInventoryStore()
      let resolvePromise: (value: Supplier[]) => void
      const promise = new Promise<Supplier[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(inventoryService, 'fetchSuppliers').mockReturnValue(promise)

      const loadPromise = store.loadSuppliers()
      expect(store.isLoadingSuppliers).toBe(true)

      resolvePromise!([])
      await loadPromise

      expect(store.isLoadingSuppliers).toBe(false)
    })
  })

  describe('productStatusSummary', () => {
    it('calculates product status summary correctly', async () => {
      const store = useInventoryStore()
      const mockProducts: InventoryProduct[] = [
        { id: '1', sku: 'SKU-001', name: 'A', stockLevel: 100, stockStatus: '安定', unitPrice: 1000, category: 'Cat1' },
        { id: '2', sku: 'SKU-002', name: 'B', stockLevel: 50, stockStatus: '安定', unitPrice: 2000, category: 'Cat2' },
        { id: '3', sku: 'SKU-003', name: 'C', stockLevel: 10, stockStatus: '警告', unitPrice: 3000, category: 'Cat3' },
        { id: '4', sku: 'SKU-004', name: 'D', stockLevel: 0, stockStatus: '欠品', unitPrice: 4000, category: 'Cat4' },
      ]

      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockResolvedValue(mockProducts)

      await store.loadProducts()

      expect(store.productStatusSummary).toEqual({
        安定: 2,
        警告: 1,
        欠品: 1,
      })
    })

    it('returns zeros when no products', () => {
      const store = useInventoryStore()
      store.products = []

      expect(store.productStatusSummary).toEqual({
        安定: 0,
        警告: 0,
        欠品: 0,
      })
    })
  })

  describe('totalInventoryValue', () => {
    it('calculates total inventory value correctly', async () => {
      const store = useInventoryStore()
      const mockProducts: InventoryProduct[] = [
        { id: '1', sku: 'SKU-001', name: 'A', stockLevel: 10, stockStatus: '安定', unitPrice: 1000, category: 'Cat1' },
        { id: '2', sku: 'SKU-002', name: 'B', stockLevel: 20, stockStatus: '安定', unitPrice: 2000, category: 'Cat2' },
        { id: '3', sku: 'SKU-003', name: 'C', stockLevel: 30, stockStatus: '警告', unitPrice: 3000, category: 'Cat3' },
      ]

      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockResolvedValue(mockProducts)

      await store.loadProducts()

      expect(store.totalInventoryValue).toBe(60) // 10 + 20 + 30
    })

    it('returns zero when no products', () => {
      const store = useInventoryStore()
      store.products = []

      expect(store.totalInventoryValue).toBe(0)
    })
  })
})



