import type { InventoryProduct, Supplier } from '@/types/inventory'

export const inventoryProductsDemo: InventoryProduct[] = [
  {
    sku: 'ERP-STD',
    name: 'クラウドERP スタンダード',
    category: 'SaaS',
    stockStatus: '警告',
    stockLevel: 124,
    reorderPoint: 180,
    leadTime: 7,
    restockSchedule: [
      { date: '2024-11-15', quantity: 80, supplier: '東日本DC' },
      { date: '2024-11-22', quantity: 120, supplier: '関西DC' },
    ],
    forecast: {
      labels: ['今週', '1週後', '2週後', '3週後', '4週後'],
      values: [140, 160, 176, 188, 194],
    },
  },
  {
    sku: 'ERP-ADV',
    name: 'クラウドERP アドバンス',
    category: 'SaaS',
    stockStatus: '安定',
    stockLevel: 86,
    reorderPoint: 120,
    leadTime: 14,
    restockSchedule: [
      { date: '2024-11-18', quantity: 60, supplier: '東日本DC' },
    ],
    forecast: {
      labels: ['今週', '1週後', '2週後', '3週後', '4週後'],
      values: [80, 90, 94, 102, 108],
    },
  },
]

export const suppliersDemo: Supplier[] = [
  {
    id: 'sp-1',
    name: '東日本データセンター株式会社',
    category: 'SaaSインフラ',
    region: '東日本',
    rating: 4.5,
    leadTime: 5,
    onTimeRate: 98,
    skus: ['ERP-STD', 'ERP-ADV'],
  },
  {
    id: 'sp-2',
    name: '関西テックロジスティクス',
    category: '物流',
    region: '西日本',
    rating: 4.2,
    leadTime: 7,
    onTimeRate: 94,
    skus: ['ERP-STD'],
  },
  {
    id: 'sp-3',
    name: 'グローバルクラウドパートナーズ',
    category: 'インフラ',
    region: '海外',
    rating: 4.8,
    leadTime: 10,
    onTimeRate: 96,
    skus: ['ERP-ADV', 'ERP-ENT'],
  },
]

