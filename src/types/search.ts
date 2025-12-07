export interface SearchResultItem {
  id: string
  title: string
  description: string
  to: unknown
  meta: string
  category: 'orders' | 'customers' | 'products' | 'reports' | 'other'
}

