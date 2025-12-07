import type { CustomerSummary, SupportTicket } from '@/types/customers'

export const customerSummariesDemo: CustomerSummary[] = [
  {
    id: 'c-1',
    name: '株式会社グローバルテック',
    industry: 'IT・通信',
    lifecycleStage: '契約中',
    accountOwner: '田中 太郎',
    annualRevenue: 12400000,
    lastActivity: '2024-11-08',
    createdAt: '2021-04-03',
    updatedAt: '2024-11-08',
  },
  {
    id: 'c-2',
    name: 'ネクストリンク',
    industry: '製造',
    lifecycleStage: '商談中',
    accountOwner: '佐藤 花子',
    annualRevenue: 7800000,
    lastActivity: '2024-11-06',
    createdAt: '2022-07-18',
    updatedAt: '2024-11-06',
  },
  {
    id: 'c-3',
    name: 'ブルースカイ商事',
    industry: '卸売',
    lifecycleStage: 'カスタマー',
    accountOwner: '高橋 由美',
    annualRevenue: 3280000,
    lastActivity: '2024-11-05',
    createdAt: '2023-01-10',
    updatedAt: '2024-11-05',
  },
]

export const supportTicketsDemo: SupportTicket[] = [
  {
    id: 's-1',
    title: '請求書の二重発行について',
    customer: '株式会社グローバルテック',
    description: '10月分の請求書が二重に発行されたとの問い合わせ。',
    owner: '田中 太郎',
    priority: '高',
    status: '対応中',
    updatedAt: '2024-11-09T12:00:00',
    createdAt: '2024-11-08T09:40:00',
  },
  {
    id: 's-2',
    title: '管理画面のレスポンス遅延',
    customer: 'ネクストリンク',
    description: '在庫モジュールでレスポンスが遅いとの報告。',
    owner: '佐藤 花子',
    priority: '中',
    status: '待機',
    updatedAt: '2024-11-08T16:30:00',
    createdAt: '2024-11-07T18:10:00',
  },
  {
    id: 's-3',
    title: 'アカウント追加ができない',
    customer: 'ブルースカイ商事',
    description: '新しいユーザーアカウントの追加時にエラーが発生。',
    owner: '高橋 由美',
    priority: '高',
    status: '対応中',
    updatedAt: '2024-11-07T09:45:00',
    createdAt: '2024-11-06T13:15:00',
  },
]

