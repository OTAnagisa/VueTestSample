import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { createRouter, createMemoryHistory } from 'vue-router'
import { nextTick } from 'vue'
import App from '@/App.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useUserStore } from '@/stores/userStore'

describe('App', () => {
  it('mounts application layout', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', name: 'dashboard', component: { template: '<div>Dashboard</div>' } }],
    })
    router.push('/')
    await router.isReady()

    const { getByText } = renderWithPlugins(App, { pinia, router })
    const userStore = useUserStore()
    userStore.profile = {
      name: '青木 拓真',
      role: 'Manager',
      email: 'test@example.com',
      phone: '',
      language: '日本語',
    }

    await nextTick()

    expect(getByText('ダッシュボード')).toBeInTheDocument()
  })
})



