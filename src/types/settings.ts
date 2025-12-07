export interface UserProfile {
  name: string
  role: string
  email: string
  phone: string
  language: string
  bio?: string
  signature?: string
  lastLogin?: string
}

export interface TeamMember {
  name: string
  email: string
  role: string
  lastLogin: string
  status: 'アクティブ' | '一時停止'
}

export interface PermissionTemplate {
  name: string
  color: string
  abilities: string[]
}

export interface IntegrationItem {
  id: string
  name: string
  category: string
  enabled: boolean
  description: string
  features: string[]
}

export interface NotificationCategoryOption {
  key: string
  label: string
  enabled: boolean
}

export interface NotificationCategory {
  key: string
  title: string
  enabled: boolean
  options: NotificationCategoryOption[]
}

export interface SessionInfo {
  device: string
  location: string
  lastActive: string
}

