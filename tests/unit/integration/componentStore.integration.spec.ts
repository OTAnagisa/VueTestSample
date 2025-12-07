/**
 * コンポーネント + ストアの統合テスト
 * 
 * テスト内容:
 * - コンポーネントとストアの統合動作
 * - ストアの状態がコンポーネントに反映されること
 * - コンポーネントの操作がストアに反映されること
 * - ローディング状態の反映
 * - フィルタリング機能の動作
 * 
 * モック方法:
 * - ストアのアクション（loadOrders）をvi.fn()でモック
 * - ストアの状態（orders, isLoadingOrders）を直接設定
 * - サービス層はモックしない（コンポーネントとストアの統合のみをテスト）
 * 
 * このテストの目的:
 * - コンポーネントがストアの状態を正しく表示することを確認
 * - コンポーネントの操作がストアのアクションを呼び出すことを確認
 * - ストアの状態変更がコンポーネントに反映されることを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, waitFor } from '@testing-library/vue'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import SalesOrdersPage from '@/modules/sales/views/SalesOrdersPage.vue'
import { useSalesStore } from '@/stores/salesStore'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import type { SalesOrder } from '@/types/sales'

describe('コンポーネント + ストアの統合テスト', () => {
  // 各テストの前にモックをクリア
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('SalesOrdersPage + salesStore - 受注ページとストアの統合', () => {
    it('ストアのデータをコンポーネントに表示する', async () => {
      // TestingPiniaを作成
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      // コンポーネントをレンダリング
      const { getByText } = renderWithPlugins(SalesOrdersPage, { pinia })
      
      // ストアを取得
      const store = useSalesStore()
      // ストアのアクションをモック（実際には呼ばれない）
      store.loadOrders = vi.fn()
      // ストアの状態を直接設定（モックデータ）
      store.orders = [
        {
          id: '1',
          orderNumber: 'SO-001',
          customer: 'A社',
          status: '新規',
          total: 100000,
          expectedDelivery: '2024-01-01',
          salesRep: '田中',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]
      // Vueのリアクティブな更新を待つ
      await nextTick()

      // コンポーネントにデータが表示されることを確認
      expect(getByText('SO-001')).toBeInTheDocument()
      expect(getByText('A社')).toBeInTheDocument()
    })

    it('コンポーネントマウント時にストアのアクションを呼び出す', async () => {
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      // スパイ関数を作成（関数の呼び出しを追跡）
      const loadOrdersSpy = vi.fn()
      
      // コンポーネントをレンダリング
      renderWithPlugins(SalesOrdersPage, { pinia })
      
      const store = useSalesStore()
      // ストアのアクションをスパイ関数に置き換え
      store.loadOrders = loadOrdersSpy
      store.orders = []
      await nextTick()

      // コンポーネントマウント時にloadOrdersが呼ばれることを確認
      await waitFor(() => {
        expect(loadOrdersSpy).toHaveBeenCalled()
      })
    })

    it('フィルタを適用するとストアのアクションが呼ばれる', async () => {
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      const loadOrdersSpy = vi.fn()
      const { getByLabelText } = renderWithPlugins(SalesOrdersPage, { pinia })
      
      const store = useSalesStore()
      store.loadOrders = loadOrdersSpy
      store.orders = []
      await nextTick()

      // キーワード入力フィールドを取得
      const keywordInput = getByLabelText('キーワード検索') as HTMLInputElement
      // フィルタキーワードを入力
      await fireEvent.update(keywordInput, 'test')
      // Enterキーを押す
      await fireEvent.keyUp(keywordInput, { key: 'Enter' })
      await nextTick()

      // ストアのアクションが正しいフィルタで呼ばれることを確認
      await waitFor(() => {
        expect(loadOrdersSpy).toHaveBeenCalledWith(
          expect.objectContaining({
            keyword: 'test',
          }),
        )
      })
    })

    it('ストアのローディング状態がコンポーネントに反映される', async () => {
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      const { container } = renderWithPlugins(SalesOrdersPage, { pinia })
      
      const store = useSalesStore()
      store.loadOrders = vi.fn()
      // ローディング状態を設定
      store.isLoadingOrders = true
      store.orders = []
      await nextTick()

      // ローディングスケルトンが表示されることを確認
      const skeleton = container.querySelector('.v-skeleton-loader')
      expect(skeleton).toBeInTheDocument()
    })

    it('ストアの状態に基づいて表示データがフィルタリングされる', async () => {
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      const { getByText, queryByText, getByLabelText } = renderWithPlugins(SalesOrdersPage, { pinia })
      
      const store = useSalesStore()
      store.loadOrders = vi.fn()
      // 複数の受注データを設定
      store.orders = [
        {
          id: '1',
          orderNumber: 'SO-001',
          customer: 'A社',
          status: '新規',
          total: 100000,
          expectedDelivery: '2024-01-01',
          salesRep: '田中',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
        {
          id: '2',
          orderNumber: 'SO-002',
          customer: 'B社',
          status: '完了',
          total: 200000,
          expectedDelivery: '2024-01-02',
          salesRep: '佐藤',
          createdAt: '2024-01-02',
          updatedAt: '2024-01-02',
        },
      ]
      await nextTick()

      // 両方のデータが表示されることを確認
      expect(getByText('A社')).toBeInTheDocument()
      expect(getByText('B社')).toBeInTheDocument()

      // フィルタを適用: キーワード入力フィールドに「B社」を入力
      const keywordInput = getByLabelText('キーワード検索') as HTMLInputElement
      await fireEvent.update(keywordInput, 'B社')
      await nextTick()

      // フィルタ後の結果を確認
      expect(getByText('B社')).toBeInTheDocument() // 「B社」は表示される
      expect(queryByText('A社')).not.toBeInTheDocument() // 「A社」は表示されない
    })
  })
})
