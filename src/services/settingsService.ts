import { httpClient } from './httpClient'
import {
  integrationsDemo,
  notificationCategoriesDemo,
  permissionTemplatesDemo,
  sessionsDemo,
  teamMembersDemo,
  userProfileDemo,
} from '@/data/settingsDemo'
import type {
  IntegrationItem,
  NotificationCategory,
  PermissionTemplate,
  SessionInfo,
  TeamMember,
  UserProfile,
} from '@/types/settings'

const shouldUseDemo = () =>
  import.meta.env.VITE_USE_MSW !== 'true' && !import.meta.env.VITE_API_BASE_URL

export async function fetchUserProfile(): Promise<UserProfile> {
  if (shouldUseDemo()) {
    return Promise.resolve(userProfileDemo)
  }

  return httpClient.get<UserProfile>('/settings/profile')
}

export async function updateUserProfile(profile: UserProfile): Promise<UserProfile> {
  if (shouldUseDemo()) {
    return Promise.resolve(profile)
  }

  return httpClient.put<UserProfile, UserProfile>('/settings/profile', profile)
}

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(teamMembersDemo)
  }

  return httpClient.get<TeamMember[]>('/settings/team')
}

export async function fetchPermissionTemplates(): Promise<PermissionTemplate[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(permissionTemplatesDemo)
  }

  return httpClient.get<PermissionTemplate[]>('/settings/permission-templates')
}

export async function fetchIntegrations(): Promise<IntegrationItem[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(integrationsDemo)
  }

  return httpClient.get<IntegrationItem[]>('/settings/integrations')
}

export async function fetchNotificationCategories(): Promise<NotificationCategory[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(notificationCategoriesDemo)
  }

  return httpClient.get<NotificationCategory[]>('/settings/notifications')
}

export async function fetchSessions(): Promise<SessionInfo[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(sessionsDemo)
  }

  return httpClient.get<SessionInfo[]>('/settings/sessions')
}

