import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import SettingsIntegrationsPage from '@/modules/settings/views/SettingsIntegrationsPage.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useSettingsStore } from '@/stores/settingsStore'

describe('SettingsIntegrationsPage', () => {
  it('renders integration cards', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(SettingsIntegrationsPage, { pinia })
    const settingsStore = useSettingsStore()
    settingsStore.loadIntegrations = vi.fn()
    settingsStore.integrations = [
      { id: 'int-1', name: 'Salesforce', category: 'CRM', enabled: true, description: 'test', features: ['sync'] },
    ]

    await nextTick()

    expect(getByText('Salesforce')).toBeInTheDocument()
    expect(getByText('設定を編集')).toBeInTheDocument()
  })
})

