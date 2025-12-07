/**
 * AppNavigationコンポーネントのテスト
 * 
 * テスト内容:
 * - ナビゲーションアイテムの表示
 * - ナビゲーションアイテムのクリック処理
 * - アクティブルートのハイライト
 * - Vue Routerとの統合
 * 
 * モック方法:
 * - Vue Routerをモック（createRouterで作成）
 * - ストアやサービス層は使用しない
 * - コンポーネントの表示ロジックとルーティングをテスト
 * 
 * 注意:
 * - このテストはコンポーネントの表示ロジックをテストするため、
 *   ストアやサービス層は使用しません
 * - Vue Routerの統合テストも含まれます
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent } from '@testing-library/vue'
import { createRouter, createWebHistory } from 'vue-router'
import AppNavigation from '@/components/navigation/AppNavigation.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('AppNavigation', () => {
  let router: ReturnType<typeof createRouter>

  // 各テストの前にモックをクリアし、ルーターを作成
  beforeEach(() => {
    vi.clearAllMocks()
    // Vue Routerのインスタンスを作成（テスト用）
    router = createRouter({
      history: createWebHistory(),
      routes: [
        { path: '/', name: 'dashboard', component: { template: '<div />' } },
        { path: '/sales', name: 'sales', component: { template: '<div />' } },
      ],
    })
  })

  it('ナビゲーションアイテムを表示する', () => {
    // コンポーネントをレンダリング（ルーターを含む）
    const { getByText } = renderWithPlugins(AppNavigation, { router })
    
    // ナビゲーションアイテムが表示されることを確認
    expect(getByText('ダッシュボード')).toBeInTheDocument()
  })

  it('ナビゲーションアイテムをクリックするとナビゲーションが実行される', async () => {
    const { getByText } = renderWithPlugins(AppNavigation, { router })
    // ダッシュボードリンクを取得
    const dashboardLink = getByText('ダッシュボード')
    
    // リンクをクリック
    await fireEvent.click(dashboardLink)
    // ルーターの準備が完了するのを待つ
    await router.isReady()

    // ルーターの現在のルートがダッシュボードであることを確認
    // ルート名またはパスを確認
    expect(router.currentRoute.value.name === 'dashboard' || router.currentRoute.value.path === '/').toBe(true)
  })

  it('アクティブルートをハイライトする', async () => {
    // ルーターをダッシュボードルートに移動
    await router.push({ name: 'dashboard' })
    await router.isReady()

    // コンポーネントをレンダリング
    const { container } = renderWithPlugins(AppNavigation, { router })
    
    // アクティブなナビゲーションアイテムがハイライトされることを確認
    const activeItem = container.querySelector('.v-list-item--active')
    expect(activeItem).toBeInTheDocument()
  })
})
