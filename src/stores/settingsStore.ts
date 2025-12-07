import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  fetchIntegrations,
  fetchNotificationCategories,
  fetchPermissionTemplates,
  fetchSessions,
  fetchTeamMembers,
} from '@/services/settingsService'
import type {
  IntegrationItem,
  NotificationCategory,
  PermissionTemplate,
  SessionInfo,
  TeamMember,
} from '@/types/settings'

export const useSettingsStore = defineStore('settings', () => {
  const teamMembers = ref<TeamMember[]>([])
  const permissionTemplates = ref<PermissionTemplate[]>([])
  const integrations = ref<IntegrationItem[]>([])
  const notificationCategories = ref<NotificationCategory[]>([])
  const sessions = ref<SessionInfo[]>([])

  const isLoadingTeam = ref(false)
  const isLoadingIntegrations = ref(false)
  const isLoadingNotifications = ref(false)
  const isLoadingSessions = ref(false)

  const loadTeamMembers = async () => {
    if (isLoadingTeam.value) return
    isLoadingTeam.value = true
    try {
      teamMembers.value = await fetchTeamMembers()
      permissionTemplates.value = await fetchPermissionTemplates()
    } finally {
      isLoadingTeam.value = false
    }
  }

  const loadIntegrations = async () => {
    if (isLoadingIntegrations.value) return
    isLoadingIntegrations.value = true
    try {
      integrations.value = await fetchIntegrations()
    } finally {
      isLoadingIntegrations.value = false
    }
  }

  const loadNotifications = async () => {
    if (isLoadingNotifications.value) return
    isLoadingNotifications.value = true
    try {
      notificationCategories.value = await fetchNotificationCategories()
    } finally {
      isLoadingNotifications.value = false
    }
  }

  const loadSessions = async () => {
    if (isLoadingSessions.value) return
    isLoadingSessions.value = true
    try {
      sessions.value = await fetchSessions()
    } finally {
      isLoadingSessions.value = false
    }
  }

  return {
    teamMembers,
    permissionTemplates,
    integrations,
    notificationCategories,
    sessions,
    isLoadingTeam,
    isLoadingIntegrations,
    isLoadingNotifications,
    isLoadingSessions,
    loadTeamMembers,
    loadIntegrations,
    loadNotifications,
    loadSessions,
  }
})

