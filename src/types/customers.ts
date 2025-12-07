export type CustomerLifecycleStage = 'リード' | '商談中' | '契約中' | 'カスタマー'

export interface CustomerSummary {
  id: string
  name: string
  industry: string
  lifecycleStage: CustomerLifecycleStage
  accountOwner: string
  annualRevenue: number
  lastActivity: string
  createdAt: string
  updatedAt: string
}

export type SupportPriority = '高' | '中' | '低'
export type SupportStatus = '対応中' | '待機' | '解決済み'

export interface SupportTicket {
  id: string
  title: string
  customer: string
  description: string
  owner: string
  priority: SupportPriority
  status: SupportStatus
  updatedAt: string
  createdAt: string
}

