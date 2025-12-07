import type {
  IntegrationItem,
  NotificationCategory,
  PermissionTemplate,
  SessionInfo,
  TeamMember,
  UserProfile,
} from '@/types/settings'

export const userProfileDemo: UserProfile = {
  name: '青木 拓真',
  role: '営業統括マネージャー',
  email: 'aoki@example.com',
  phone: '03-1234-5678',
  language: '日本語',
  bio: 'エンタープライズ営業部門を統括しています。カスタマーサクセスとの連携を重視しています。',
  signature: `--
青木 拓真 / Sales Director
Acme Suite`,
  lastLogin: '2025-11-09 08:24',
}

export const teamMembersDemo: TeamMember[] = [
  {
    name: '田中 太郎',
    email: 'tanaka@example.com',
    role: '管理者',
    lastLogin: '2025-11-09 12:20',
    status: 'アクティブ',
  },
  {
    name: '佐藤 花子',
    email: 'sato@example.com',
    role: '営業リーダー',
    lastLogin: '2025-11-09 11:05',
    status: 'アクティブ',
  },
  {
    name: '高橋 由美',
    email: 'takahashi@example.com',
    role: 'アナリスト',
    lastLogin: '2025-11-08 18:45',
    status: '一時停止',
  },
]

export const permissionTemplatesDemo: PermissionTemplate[] = [
  {
    name: '営業マネージャー',
    color: 'primary',
    abilities: ['販売データの閲覧/編集', 'レポート出力', 'チーム管理'],
  },
  {
    name: 'カスタマーサクセス',
    color: 'teal',
    abilities: ['顧客データの管理', 'サポート案件閲覧', '通知設定'],
  },
  {
    name: '財務担当',
    color: 'deep-purple',
    abilities: ['請求書の発行', '支払ステータスの更新', '会計システム連携'],
  },
]

export const integrationsDemo: IntegrationItem[] = [
  {
    id: 'int-1',
    name: 'Salesforce',
    category: 'CRM',
    enabled: true,
    description: '営業活動をSalesforceとリアルタイムに同期します。リード、商談、顧客情報を自動連携。',
    features: ['顧客データの双方向同期', '活動ログ連携', '商談ステータス連携'],
  },
  {
    id: 'int-2',
    name: 'Slack',
    category: 'コミュニケーション',
    enabled: true,
    description: '重要な更新やアラートを指定の Slack チャンネルへ通知します。',
    features: ['受注アラート', 'サポートエスカレーション通知', '在庫警告'],
  },
  {
    id: 'int-3',
    name: 'freee 会計',
    category: '会計',
    enabled: false,
    description: '請求、支払ステータス、会計仕訳を freee 会計と連携して業務効率化を実現します。',
    features: ['請求書の自動発行', '支払状況の同期', '税区分のマッピング'],
  },
]

export const notificationCategoriesDemo: NotificationCategory[] = [
  {
    key: 'sales',
    title: '販売',
    enabled: true,
    options: [
      { key: 'new-order', label: '新規受注の通知', enabled: true },
      { key: 'overdue', label: '納期遅延のアラート', enabled: true },
      { key: 'quote-expiration', label: '見積有効期限の警告', enabled: false },
    ],
  },
  {
    key: 'support',
    title: 'カスタマーサポート',
    enabled: true,
    options: [
      { key: 'new-ticket', label: '新規サポート案件', enabled: true },
      { key: 'escalation', label: 'エスカレーション', enabled: true },
    ],
  },
  {
    key: 'inventory',
    title: '在庫',
    enabled: false,
    options: [
      { key: 'low-stock', label: '在庫警告', enabled: true },
      { key: 'restock', label: '補充完了通知', enabled: false },
    ],
  },
]

export const sessionsDemo: SessionInfo[] = [
  {
    device: 'Windows PC（Edge）',
    location: '東京',
    lastActive: '2025-11-10 09:12',
  },
  {
    device: 'iPhone 15（Safari）',
    location: '東京',
    lastActive: '2025-11-09 22:41',
  },
]

