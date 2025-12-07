import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { createRouter, createMemoryHistory } from 'vue-router'
import { nextTick } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import { useUserStore } from '@/stores/userStore'

describe('AppLayout', () => {
  it('renders navigation and breadcrumbs', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', name: 'dashboard', component: { template: '<div>Dashboard Content</div>' } }],
    })

    router.push('/')
    await router.isReady()

    const { getByText } = renderWithPlugins(AppLayout, { pinia, router })
    const userStore = useUserStore()
    userStore.profile = {
      name: '青木 拓真',
      role: 'Manager',
      email: 'test@example.com',
      phone: '',
      language: '日本語',
    }

    await nextTick()

    expect(getByText('Acme Suite')).toBeInTheDocument()
    expect(getByText('ダッシュボード')).toBeInTheDocument()
  })
})



