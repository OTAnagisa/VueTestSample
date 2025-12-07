import { describe, it, expect } from 'vitest'
import { createRouter, createMemoryHistory } from 'vue-router'
import SettingsLayout from '@/modules/settings/views/SettingsLayout.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('SettingsLayout', () => {
  it('renders settings tabs', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/settings/profile', name: 'settings-profile', component: { template: '<div />' } }],
    })
    router.push('/settings/profile')
    await router.isReady()

    const { getByText } = renderWithPlugins(SettingsLayout, { router })
    expect(getByText('設定')).toBeInTheDocument()
    expect(getByText('プロフィール')).toBeInTheDocument()
  })
})



