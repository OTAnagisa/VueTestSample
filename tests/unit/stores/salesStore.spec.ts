/**
 * salesStoreのテスト
 * 
 * テスト内容:
 * - ストアのアクション（loadOrders, loadQuotes）の動作確認
 * - サービス層との統合テスト（サービス層をモック）
 * - ローディング状態の管理
 * - エラーハンドリング
 * - computedプロパティ（statusCounts）の動作確認
 * 
 * モック方法:
 * - サービス層（salesService）の関数をvi.spyOnでモック
 * - 実際のHTTPリクエストは行われず、モックデータを返す
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import * as salesService from '@/services/salesService'
import type { SalesOrder, SalesOrderFilter, SalesQuote } from '@/types/sales'

describe('salesStore', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  // これにより、テスト間で状態が干渉しないようにする
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks() // すべてのモックをクリア
  })

  describe('loadOrders - 受注データの読み込み', () => {
    it('サービスから受注データを正常に読み込む', async () => {
      // テストデータの準備
      const store = useSalesStore()
      const mockOrders: SalesOrder[] = [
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

      // サービス層のfetchSalesOrders関数をモック
      // 実際のAPI呼び出しは行われず、モックデータを返す
      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue(mockOrders)

      // ストアのアクションを実行
      await store.loadOrders()

      // アサーション: ストアにデータが正しく設定されることを確認
      expect(store.orders).toEqual(mockOrders)
      expect(store.isLoadingOrders).toBe(false) // ローディング状態が解除されている
      expect(salesService.fetchSalesOrders).toHaveBeenCalledOnce() // サービスが1回呼ばれたことを確認
    })

    it('フィルタが指定された場合、サービスにフィルタを渡す', async () => {
      const store = useSalesStore()
      const filter: SalesOrderFilter = { keyword: 'A社', status: '新規' }
      const mockOrders: SalesOrder[] = []

      // サービスをモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue(mockOrders)

      // フィルタを指定してデータを読み込む
      await store.loadOrders(filter)

      // アサーション: サービスが正しいフィルタで呼ばれたことを確認
      expect(salesService.fetchSalesOrders).toHaveBeenCalledWith(filter)
      // 最後に使用したフィルタが保存されていることを確認
      expect(store.lastFilter).toEqual(filter)
    })

    it('ローディング状態が正しく設定される', async () => {
      const store = useSalesStore()
      // 非同期処理を制御するためのPromiseを作成
      let resolvePromise: (value: SalesOrder[]) => void
      const promise = new Promise<SalesOrder[]>((resolve) => {
        resolvePromise = resolve
      })

      // サービスがこのPromiseを返すようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockReturnValue(promise)

      // データ読み込みを開始
      const loadPromise = store.loadOrders()
      // ローディング中であることを確認
      expect(store.isLoadingOrders).toBe(true)

      // Promiseを解決してデータ読み込みを完了
      resolvePromise!([])
      await loadPromise

      // ローディング状態が解除されたことを確認
      expect(store.isLoadingOrders).toBe(false)
    })

    it('同時に複数の読み込みリクエストが発生した場合、最初の1回のみ実行される', async () => {
      const store = useSalesStore()
      // 非同期処理を制御するためのPromiseを作成
      let resolvePromise: (value: SalesOrder[]) => void
      const promise = new Promise<SalesOrder[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(salesService, 'fetchSalesOrders').mockReturnValue(promise)

      // 2回連続でloadOrdersを呼び出す
      store.loadOrders()
      store.loadOrders() // 2回目の呼び出し

      // サービスは1回のみ呼ばれることを確認（同時リクエストの防止）
      expect(salesService.fetchSalesOrders).toHaveBeenCalledOnce()

      // Promiseを解決
      resolvePromise!([])
      await promise
    })

    it('サービスでエラーが発生した場合、適切にエラーを処理する', async () => {
      const store = useSalesStore()
      const error = new Error('Network error')

      // サービスがエラーをthrowするようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('Network error')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
    })

    it('最後に使用したフィルタが保存される', async () => {
      const store = useSalesStore()
      const filter: SalesOrderFilter = { keyword: 'test' }

      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue([])

      await store.loadOrders(filter)

      // 最後に使用したフィルタが保存されていることを確認
      expect(store.lastFilter).toEqual(filter)
    })
  })

  describe('loadQuotes - 見積データの読み込み', () => {
    it('サービスから見積データを正常に読み込む', async () => {
      const store = useSalesStore()
      const mockQuotes: SalesQuote[] = [
        {
          id: '1',
          quoteNumber: 'QT-001',
          customer: 'B社',
          status: '承認待ち',
          total: 50000,
          validUntil: '2024-02-01',
          salesRep: '佐藤',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]

      // サービス層をモック
      vi.spyOn(salesService, 'fetchSalesQuotes').mockResolvedValue(mockQuotes)

      await store.loadQuotes()

      // アサーション
      expect(store.quotes).toEqual(mockQuotes)
      expect(store.isLoadingQuotes).toBe(false)
    })

    it('ローディング状態が正しく設定される', async () => {
      const store = useSalesStore()
      let resolvePromise: (value: SalesQuote[]) => void
      const promise = new Promise<SalesQuote[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(salesService, 'fetchSalesQuotes').mockReturnValue(promise)

      const loadPromise = store.loadQuotes()
      expect(store.isLoadingQuotes).toBe(true)

      resolvePromise!([])
      await loadPromise

      expect(store.isLoadingQuotes).toBe(false)
    })

    it('同時に複数の読み込みリクエストが発生した場合、最初の1回のみ実行される', async () => {
      const store = useSalesStore()
      let resolvePromise: (value: SalesQuote[]) => void
      const promise = new Promise<SalesQuote[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(salesService, 'fetchSalesQuotes').mockReturnValue(promise)

      store.loadQuotes()
      store.loadQuotes()

      expect(salesService.fetchSalesQuotes).toHaveBeenCalledOnce()

      resolvePromise!([])
      await promise
    })
  })

  describe('statusCounts - ステータス別の受注数の計算', () => {
    it('受注データからステータス別の数を正しく計算する', async () => {
      const store = useSalesStore()
      const mockOrders: SalesOrder[] = [
        { id: '1', orderNumber: 'SO-001', customer: 'A', status: '新規', total: 100, expectedDelivery: '2024-01-01', salesRep: '田中', createdAt: '', updatedAt: '' },
        { id: '2', orderNumber: 'SO-002', customer: 'B', status: '新規', total: 200, expectedDelivery: '2024-01-02', salesRep: '佐藤', createdAt: '', updatedAt: '' },
        { id: '3', orderNumber: 'SO-003', customer: 'C', status: '完了', total: 300, expectedDelivery: '2024-01-03', salesRep: '鈴木', createdAt: '', updatedAt: '' },
      ]

      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue(mockOrders)

      await store.loadOrders()

      // computedプロパティが正しく計算されることを確認
      expect(store.statusCounts).toEqual({
        新規: 2,
        完了: 1,
      })
    })

    it('受注データが空の場合、空のオブジェクトを返す', () => {
      const store = useSalesStore()
      store.orders = []

      // 空のデータの場合、statusCountsは空のオブジェクトになる
      expect(store.statusCounts).toEqual({})
    })
  })

  describe('resetFilters - フィルタのリセット', () => {
    it('最後に使用したフィルタをリセットする', async () => {
      const store = useSalesStore()
      const filter: SalesOrderFilter = { keyword: 'test' }

      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue([])

      // フィルタを使用してデータを読み込む
      await store.loadOrders(filter)
      expect(store.lastFilter).toEqual(filter)

      // フィルタをリセット
      store.resetFilters()
      // フィルタが未定義になることを確認
      expect(store.lastFilter).toBeUndefined()
    })
  })
})
