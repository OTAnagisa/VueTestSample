import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import SettingsNotificationsPage from '@/modules/settings/views/SettingsNotificationsPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useSettingsStore } from '@/stores/settingsStore'

describe('SettingsNotificationsPage', () => {
  it('renders notification categories', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(SettingsNotificationsPage, { pinia })
    const settingsStore = useSettingsStore()
    settingsStore.loadNotifications = vi.fn()
    settingsStore.notificationCategories = [
      {
        key: 'sales',
        title: '販売',
        enabled: true,
        options: [{ key: 'new-order', label: '新規受注の通知', enabled: true }],
      },
    ]

    await nextTick()

    expect(getByText('通知カテゴリ')).toBeInTheDocument()
    expect(getByText('販売')).toBeInTheDocument()
  })
})



