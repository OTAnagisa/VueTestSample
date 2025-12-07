export interface KpiItem {
  title: string
  value: string
  icon: string
  color: string
}

export interface AlertItem {
  title: string
  message: string
  type: 'info' | 'warning' | 'error' | 'success'
}

export interface SegmentShare {
  label: string
  value: number
  color: string
}

export interface TrendSeries {
  labels: string[]
  values: number[]
}

