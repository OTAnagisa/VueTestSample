/**
 * CustomerListPageコンポーネントのテスト
 * 
 * テスト内容:
 * - コンポーネントの表示ロジック
 * - ストアとの統合（ストアの状態を直接設定）
 * - ローディング状態の表示
 * - データフォーマット（通貨、日付）
 * - 空データの処理
 * - ライフサイクルフック（onMounted）の動作
 * 
 * モック方法:
 * - ストアのアクション（loadCustomers）をvi.fn()でモック
 * - ストアの状態（customers, isLoadingCustomers）を直接設定
 * - サービス層やHTTPクライアントはモックしない
 * - コンポーネントの表示ロジックに集中したテスト
 * 
 * 注意:
 * - このテストはコンポーネントの表示ロジックをテストするため、
 *   ストアのアクションはモックし、状態を直接設定しています
 * - ストアとサービスの統合テストは別ファイル（統合テスト）で行います
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, waitFor } from '@testing-library/vue'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import CustomerListPage from '@/modules/customers/views/CustomerListPage.vue'
import { useCustomersStore } from '@/stores/customersStore'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import type { CustomerSummary } from '@/types/customers'

describe('CustomerListPage', () => {
  // 各テストの前にモックをクリア
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('顧客テーブルのヘッダーを表示する', () => {
    // TestingPiniaを作成（ストアのアクションをスタブしない設定）
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // コンポーネントをレンダリング（Vuetify、Vue Routerなどのプラグインを含む）
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    // テーブルヘッダーが表示されることを確認
    expect(getByText('顧客名')).toBeInTheDocument()
    expect(getByText('年間売上')).toBeInTheDocument()
  })

  it('ストアから顧客データを取得して表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    // ストアを取得
    const store = useCustomersStore()
    // ストアのアクションをモック（実際には呼ばれない）
    store.loadCustomers = vi.fn()
    
    // ストアの状態を直接設定（モックデータ）
    store.customers = [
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
    ]
    // Vueのリアクティブな更新を待つ
    await nextTick()

    // コンポーネントにデータが表示されることを確認
    expect(getByText('A社')).toBeInTheDocument()
    expect(getByText('田中')).toBeInTheDocument()
  })

  it('データ読み込み中はローディングスケルトンを表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()
    // ローディング状態を設定
    store.isLoadingCustomers = true
    store.customers = []
    await nextTick()

    // ローディングスケルトンが表示されることを確認
    const skeleton = container.querySelector('.v-skeleton-loader')
    expect(skeleton).toBeInTheDocument()
  })

  it('サマリーカードを表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()
    // 顧客データを設定
    store.customers = [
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
    ]
    // computedプロパティ（customersByStage）は自動計算されるため、直接設定しない
    // ストアのcustomersデータから自動的に計算される
    await nextTick()

    // サマリーカードが表示されることを確認
    expect(getByText('アクティブ顧客')).toBeInTheDocument()
    expect(getByText('新規顧客（今月）')).toBeInTheDocument()
  })

  it('通貨を正しいフォーマットで表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()
    // 年間売上を含む顧客データを設定
    store.customers = [
      {
        id: '1',
        name: 'A社',
        industry: 'IT・通信',
        lifecycleStage: '契約中',
        accountOwner: '田中',
        annualRevenue: 1000000, // 100万円
        lastActivity: '2024-01-01',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
    ]
    await nextTick()

    // 通貨フォーマット（¥1,000,000）が表示されることを確認
    // 正規表現を使用して、カンマやノンブレーキングスペースを含む形式に対応
    expect(getByText(/¥.*1[,\u00A0]?000[,\u00A0]?000/)).toBeInTheDocument()
  })

  it('顧客データが空の場合、メッセージを表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()
    // 空のデータを設定
    store.customers = []
    await nextTick()

    // 空データメッセージが表示されることを確認
    expect(getByText('顧客データが見つかりません')).toBeInTheDocument()
  })

  it('コンポーネントマウント時にloadCustomersを呼び出す', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // スパイ関数を作成（関数の呼び出しを追跡）
    const loadCustomersSpy = vi.fn()
    
    // コンポーネントをレンダリング
    renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    // ストアのアクションをスパイ関数に置き換え
    store.loadCustomers = loadCustomersSpy
    store.customers = []
    await nextTick()

    // コンポーネントマウント時にloadCustomersが呼ばれることを確認
    await waitFor(() => {
      expect(loadCustomersSpy).toHaveBeenCalled()
    })
  })

  it('ライフサイクルステージに応じた色のチップを表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()
    store.customers = [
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
    ]
    await nextTick()

    // チップコンポーネントが表示されることを確認
    const chips = container.querySelectorAll('.v-chip')
    expect(chips.length).toBeGreaterThan(0)
  })

  it('customersByStageが空の場合でも適切に処理する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()
    store.customers = []
    // computedプロパティ（customersByStage）は自動計算されるため、直接設定しない
    await nextTick()

    // サマリーカードが表示されることを確認（値が0でも表示される）
    expect(getByText('アクティブ顧客')).toBeInTheDocument()
  })
})
