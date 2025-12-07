/**
 * AppBreadcrumbsコンポーネントのテスト
 * 
 * テスト内容:
 * - パンくずリストの表示
 * - リンクの表示とナビゲーション
 * - リンクなしアイテムの表示
 * - 複数アイテムの表示
 * - ホームアイコンの表示
 * - 空のパンくずリストの処理
 * 
 * モック方法:
 * - コンポーネントのpropsを直接設定
 * - Vue Routerをモック（renderWithPlugins内で処理）
 * - ストアやサービス層は使用しない
 * - コンポーネントの表示ロジックのみをテスト
 */

import { describe, it, expect } from 'vitest'
import AppBreadcrumbs from '@/components/common/AppBreadcrumbs.vue'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('AppBreadcrumbs', () => {
  it('パンくずリストのリンクを表示する', () => {
    // コンポーネントをレンダリング（propsとルートを設定）
    const { getByRole } = renderWithPlugins(AppBreadcrumbs, {
      props: {
        items: [
          { title: 'ホーム', to: { name: 'dashboard' } },
          { title: '販売管理', to: { name: 'sales-orders' } },
        ],
      },
      routes: [
        { path: '/', name: 'dashboard', component: { template: '<div />' } },
        { path: '/sales/orders', name: 'sales-orders', component: { template: '<div />' } },
      ],
    })

    // リンクが表示されることを確認
    expect(getByRole('link', { name: '販売管理' })).toBeInTheDocument()
  })

  it('リンクなしのパンくずアイテムを表示する', () => {
    const { getByText, queryByRole } = renderWithPlugins(AppBreadcrumbs, {
      props: {
        items: [
          { title: 'ホーム', to: { name: 'dashboard' } },
          { title: '現在のページ' }, // toが指定されていない
        ],
      },
      routes: [
        { path: '/', name: 'dashboard', component: { template: '<div />' } },
      ],
    })

    // テキストが表示されることを確認
    expect(getByText('現在のページ')).toBeInTheDocument()
    // toが指定されていないため、リンクではないことを確認
    expect(queryByRole('link', { name: '現在のページ' })).not.toBeInTheDocument()
  })

  it('複数のパンくずアイテムを表示する', () => {
    const { getByText } = renderWithPlugins(AppBreadcrumbs, {
      props: {
        items: [
          { title: 'ホーム', to: { name: 'dashboard' } },
          { title: '販売管理', to: { name: 'sales' } },
          { title: '受注一覧', to: { name: 'sales-orders' } },
        ],
      },
      routes: [
        { path: '/', name: 'dashboard', component: { template: '<div />' } },
        { path: '/sales', name: 'sales', component: { template: '<div />' } },
        { path: '/sales/orders', name: 'sales-orders', component: { template: '<div />' } },
      ],
    })

    // すべてのアイテムが表示されることを確認
    expect(getByText('ホーム')).toBeInTheDocument()
    expect(getByText('販売管理')).toBeInTheDocument()
    expect(getByText('受注一覧')).toBeInTheDocument()
  })

  it('ホームアイコンを表示する', () => {
    const { container } = renderWithPlugins(AppBreadcrumbs, {
      props: {
        items: [
          { title: 'ホーム', to: { name: 'dashboard' } },
        ],
      },
      routes: [
        { path: '/', name: 'dashboard', component: { template: '<div />' } },
      ],
    })

    // ホームアイコン（mdi-home）が表示されることを確認
    const icon = container.querySelector('.mdi-home')
    expect(icon).toBeInTheDocument()
  })

  it('空のパンくずリストを表示する', () => {
    const { container } = renderWithPlugins(AppBreadcrumbs, {
      props: {
        items: [], // 空の配列
      },
    })

    // 空のパンくずリストコンポーネントがレンダリングされることを確認
    const breadcrumbs = container.querySelector('.v-breadcrumbs')
    expect(breadcrumbs).toBeInTheDocument()
  })
})
