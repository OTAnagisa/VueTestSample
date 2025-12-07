import { httpClient } from './httpClient'
import { salesOrdersDemo, salesQuotesDemo } from '@/data/salesDemo'
import type { SalesOrder, SalesOrderFilter, SalesQuote } from '@/types/sales'

const shouldUseDemo = () =>
  import.meta.env.VITE_USE_MSW !== 'true' && !import.meta.env.VITE_API_BASE_URL

export async function fetchSalesOrders(filter?: SalesOrderFilter): Promise<SalesOrder[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(salesOrdersDemo)
  }

  return httpClient.get<SalesOrder[]>('/sales/orders', {
    query: {
      keyword: filter?.keyword,
      status: filter?.status,
      salesRep: filter?.salesRep,
    },
  })
}

export async function fetchSalesQuotes(): Promise<SalesQuote[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(salesQuotesDemo)
  }

  return httpClient.get<SalesQuote[]>('/sales/quotes')
}

