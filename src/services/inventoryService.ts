import { httpClient } from './httpClient'
import { inventoryProductsDemo, suppliersDemo } from '@/data/inventoryDemo'
import type { InventoryProduct, Supplier } from '@/types/inventory'

const shouldUseDemo = () =>
  import.meta.env.VITE_USE_MSW !== 'true' && !import.meta.env.VITE_API_BASE_URL

export async function fetchInventoryProducts(): Promise<InventoryProduct[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(inventoryProductsDemo)
  }

  return httpClient.get<InventoryProduct[]>('/inventory/products')
}

export async function fetchSuppliers(): Promise<Supplier[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(suppliersDemo)
  }

  return httpClient.get<Supplier[]>('/inventory/suppliers')
}

