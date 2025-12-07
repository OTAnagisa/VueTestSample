import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import SettingsTeamPage from '@/modules/settings/views/SettingsTeamPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useSettingsStore } from '@/stores/settingsStore'

describe('SettingsTeamPage', () => {
  it('renders team members table', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(SettingsTeamPage, { pinia })
    const settingsStore = useSettingsStore()
    settingsStore.loadTeamMembers = vi.fn()
    settingsStore.teamMembers = [
      { name: '田中 太郎', email: 'tanaka@example.com', role: '管理者', lastLogin: '2025-01-01', status: 'アクティブ' },
    ]
    settingsStore.permissionTemplates = [
      { name: '営業マネージャー', color: 'primary', abilities: ['編集'] },
    ]

    await nextTick()

    expect(getByText('チームメンバー')).toBeInTheDocument()
    expect(getByText('田中 太郎')).toBeInTheDocument()
  })
})



