import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import SettingsSecurityPage from '@/modules/settings/views/SettingsSecurityPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useSettingsStore } from '@/stores/settingsStore'

describe('SettingsSecurityPage', () => {
  it('renders session management table', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(SettingsSecurityPage, { pinia })
    const settingsStore = useSettingsStore()
    settingsStore.loadSessions = vi.fn()
    settingsStore.sessions = [
      { device: 'Windows PC', location: '東京', lastActive: '2025-01-01 10:00' },
    ]

    await nextTick()

    expect(getByText('セッション管理')).toBeInTheDocument()
    expect(getByText('Windows PC')).toBeInTheDocument()
  })
})



