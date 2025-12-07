export type SalesStatus = '新規' | '処理中' | '出荷済み' | '完了' | 'キャンセル'

export interface SalesOrder {
  id: string
  orderNumber: string
  customer: string
  status: SalesStatus
  total: number
  expectedDelivery: string
  salesRep: string
  createdAt: string
  updatedAt: string
}

export interface SalesQuoteAction {
  title: string
  dueDate: string
}

export interface SalesQuote {
  id: string
  quoteNumber: string
  customer: string
  owner: string
  amount: number
  status: '提案中' | 'フォロー中' | '承認依頼中'
  expireAt: string
  notes: string
  nextActions: SalesQuoteAction[]
  createdAt: string
  updatedAt: string
}

export interface SalesOrderFilter {
  keyword?: string
  status?: SalesStatus
  salesRep?: string
}

