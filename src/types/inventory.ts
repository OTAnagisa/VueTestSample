export type InventoryStatus = '安定' | '警告' | '欠品'

export interface InventoryForecast {
  labels: string[]
  values: number[]
}

export interface InventoryRestockSchedule {
  date: string
  quantity: number
  supplier: string
}

export interface InventoryProduct {
  sku: string
  name: string
  category: string
  stockStatus: InventoryStatus
  stockLevel: number
  reorderPoint: number
  leadTime: number
  restockSchedule: InventoryRestockSchedule[]
  forecast: InventoryForecast
}

export interface Supplier {
  id: string
  name: string
  category: string
  region: string
  rating: number
  leadTime: number
  onTimeRate: number
  skus: string[]
}

