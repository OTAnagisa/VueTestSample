import type { SearchResultItem } from '@/types/search'

export const searchResultsDemo: SearchResultItem[] = [
  {
    id: 'order-1',
    title: 'SO-20241088 - ネクストリンク',
    description: 'クラウド移行プロジェクト 第1期',
    to: { name: 'sales-orders', query: { orderId: 'SO-20241088' } },
    meta: '受注金額 ¥1,428,000 ／ 納期 2024-11-12',
    category: 'orders',
  },
  {
    id: 'customer-1',
    title: '株式会社グローバルテック',
    description: '業種: IT・通信 ／ 売上高: ¥12.4M',
    to: { name: 'customers-list', query: { customerId: 'global-tech' } },
    meta: '担当: 田中 太郎 ／ 最終更新: 2024-11-08',
    category: 'customers',
  },
  {
    id: 'product-1',
    title: 'クラウドERP スタンダード',
    description: '在庫数 124 ／ リードタイム 7日',
    to: { name: 'inventory-products', query: { sku: 'ERP-STD' } },
    meta: 'カテゴリ: SaaS',
    category: 'products',
  },
]

