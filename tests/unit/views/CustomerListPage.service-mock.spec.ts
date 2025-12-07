/**
 * CustomerListPage - サービス層をモックする方法のサンプル
 * 
 * このファイルは、サービス層をモックする方法の例を示しています。
 * 実際のプロジェクトでは、既存のCustomerListPage.spec.tsに統合するか、
 * 統合テストとして別ファイルに分けることを推奨します。
 * 
 * テスト内容:
 * - サービス層をモックしてコンポーネントとストアの統合をテスト
 * - ストアのアクションは実際に実行される（サービスがモックされる）
 * - エラーハンドリングのテスト
 * - ローディング状態のテスト
 * - computedプロパティの更新テスト
 * 
 * モック方法:
 * - サービス層（customersService）の関数をvi.spyOnでモック
 * - ストアのアクション（loadCustomers）は実際に実行される
 * - サービス層がモックされるため、実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - コンポーネント、ストア、サービスの統合をテスト
 * - 実際のデータフローをテスト
 * - サービス層のモック方法を学習するためのサンプル
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick, waitFor } from 'vue'
import CustomerListPage from '@/modules/customers/views/CustomerListPage.vue'
import { useCustomersStore } from '@/stores/customersStore'
import * as customersService from '@/services/customersService'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import type { CustomerSummary } from '@/types/customers'

describe('CustomerListPage - サービス層をモックする方法のサンプル', () => {
  // 各テストの前にモックをクリア
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('サービスから顧客データを読み込んでコンポーネントに表示する', async () => {
    // TestingPiniaを作成
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // コンポーネントをレンダリング
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })

    // サービス層をモック: モックデータを準備
    const mockCustomers: CustomerSummary[] = [
      {
        id: '1',
        name: 'A社',
        industry: 'IT・通信',
        lifecycleStage: '契約中',
        accountOwner: '田中',
        annualRevenue: 1000000,
        lastActivity: '2024-01-01',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      {
        id: '2',
        name: 'B社',
        industry: '製造',
        lifecycleStage: '商談中',
        accountOwner: '佐藤',
        annualRevenue: 500000,
        lastActivity: '2024-01-02',
        createdAt: '2024-01-02',
        updatedAt: '2024-01-02',
      },
    ]

    // サービス層のfetchCustomers関数をモック
    // 実際のAPI呼び出しは行われず、モックデータを返す
    vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue(mockCustomers)

    // ストアを取得
    const store = useCustomersStore()

    // ストアのアクションを実際に実行（サービスがモックされる）
    await store.loadCustomers()
    await nextTick()

    // アサーション: コンポーネントがストアのデータを表示することを確認
    expect(getByText('A社')).toBeInTheDocument()
    expect(getByText('B社')).toBeInTheDocument()
    // サービスが1回呼ばれたことを確認
    expect(customersService.fetchCustomers).toHaveBeenCalledOnce()
  })

  it('サービスでエラーが発生した場合、適切にエラーを処理する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })

    // サービスエラーをモック: エラーを作成
    const error = new Error('Network error')
    // サービスがエラーをthrowするようにモック
    vi.spyOn(customersService, 'fetchCustomers').mockRejectedValue(error)

    const store = useCustomersStore()

    // エラーが発生してもストアの状態が適切に更新されることを確認
    await expect(store.loadCustomers()).rejects.toThrow('Network error')
    // エラー後もローディング状態が解除されることを確認
    expect(store.isLoadingCustomers).toBe(false)
    // エラー時はデータが空のままであることを確認
    expect(store.customers).toEqual([])
  })

  it('サービスからデータを取得中はローディング状態を表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(CustomerListPage, { pinia })

    // 遅延するPromiseを作成（ローディング状態をテストするため）
    let resolvePromise: (value: CustomerSummary[]) => void
    const promise = new Promise<CustomerSummary[]>((resolve) => {
      resolvePromise = resolve
    })

    // サービスがこのPromiseを返すようにモック
    vi.spyOn(customersService, 'fetchCustomers').mockReturnValue(promise)

    const store = useCustomersStore()
    // データ読み込みを開始
    const loadPromise = store.loadCustomers()

    // ローディング中であることを確認
    expect(store.isLoadingCustomers).toBe(true)
    // ローディングスケルトンが表示されることを確認
    const skeleton = container.querySelector('.v-skeleton-loader')
    expect(skeleton).toBeInTheDocument()

    // Promiseを解決してデータ読み込みを完了
    resolvePromise!([])
    await loadPromise
    await nextTick()

    // ローディングが終了したことを確認
    expect(store.isLoadingCustomers).toBe(false)
  })

  it('サービスからデータが返されるとcomputedプロパティが更新される', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    renderWithPlugins(CustomerListPage, { pinia })

    // テストデータの準備（複数のライフサイクルステージを含む）
    const mockCustomers: CustomerSummary[] = [
      {
        id: '1',
        name: 'A社',
        industry: 'IT・通信',
        lifecycleStage: 'リード',
        accountOwner: '田中',
        annualRevenue: 1000000,
        lastActivity: '2024-01-01',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
      {
        id: '2',
        name: 'B社',
        industry: '製造',
        lifecycleStage: '契約中',
        accountOwner: '佐藤',
        annualRevenue: 500000,
        lastActivity: '2024-01-02',
        createdAt: '2024-01-02',
        updatedAt: '2024-01-02',
      },
      {
        id: '3',
        name: 'C社',
        industry: '卸売',
        lifecycleStage: '契約中',
        accountOwner: '鈴木',
        annualRevenue: 2000000,
        lastActivity: '2024-01-03',
        createdAt: '2024-01-03',
        updatedAt: '2024-01-03',
      },
    ]

    // サービスをモック
    vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue(mockCustomers)

    const store = useCustomersStore()
    // データを読み込む
    await store.loadCustomers()
    await nextTick()

    // computedプロパティ（customersByStage）が正しく更新されることを確認
    expect(store.customersByStage).toEqual({
      リード: 1,
      商談中: 0,
      契約中: 2,
      カスタマー: 0,
    })
  })
})
