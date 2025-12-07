import type { AlertItem, KpiItem, SegmentShare, TrendSeries } from '@/types/analytics'

export const salesTrendDemo: TrendSeries = {
  labels: ['2023 Q4', '2024 Q1', '2024 Q2', '2024 Q3', '2024 Q4'],
  values: [68, 72, 80, 88, 95],
}

export const segmentShareDemo: SegmentShare[] = [
  { label: 'エンタープライズ', value: 46, color: 'primary' },
  { label: '中堅企業', value: 32, color: 'teal' },
  { label: '中小企業', value: 18, color: 'deep-orange' },
  { label: 'パートナー', value: 4, color: 'purple' },
]

export const kpisDemo: KpiItem[] = [
  { title: '平均契約金額', value: '¥885,000', icon: 'mdi-finance', color: 'primary' },
  { title: '顧客維持率', value: '94%', icon: 'mdi-account-heart', color: 'teal' },
  { title: '受注サイクル', value: '34 日', icon: 'mdi-timer', color: 'orange' },
]

export const alertsDemo: AlertItem[] = [
  {
    title: '受注サイクルが長期化',
    message: '複数の案件で承認プロセスに遅延が発生しています。ワークフローの改善を検討してください。',
    type: 'warning',
  },
  {
    title: '在庫補充が必要です',
    message: 'リードタイムが7日を超える商品が複数あります。調達計画を見直してください。',
    type: 'error',
  },
]

