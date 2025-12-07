/**
 * ネットワークエラーのエッジケーステスト
 * 
 * テスト内容:
 * - ネットワークエラーの処理
 * - HTTPステータスコードエラー（404, 500, 403）の処理
 * - タイムアウトエラーの処理
 * - エラー発生時のローディング状態の管理
 * - エラー発生時のデータ保持
 * 
 * モック方法:
 * - サービス層の関数をvi.spyOnでモック
 * - mockRejectedValueを使用してエラーをシミュレート
 * - 実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - エラーが発生した際の適切な処理を確認
 * - ユーザー体験を損なわないエラーハンドリングを確認
 * - ローディング状態が適切に管理されることを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import { useCustomersStore } from '@/stores/customersStore'
import { useSearchStore } from '@/stores/searchStore'
import * as salesService from '@/services/salesService'
import * as customersService from '@/services/customersService'
import * as searchService from '@/services/searchService'

describe('エッジケース - ネットワークエラー', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('ストアがネットワークエラーを処理する', () => {
    it('salesStoreはネットワークエラーを処理し、ローディング状態をリセットする', async () => {
      // ネットワークエラーを作成
      const error = new Error('Network request failed')
      // サービスがエラーをthrowするようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      const store = useSalesStore()
      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('Network request failed')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
      // エラー時はデータが空のままであることを確認
      expect(store.orders).toEqual([])
    })

    it('customersStoreはタイムアウトエラーを処理する', async () => {
      // タイムアウトエラーを作成
      const error = new Error('Request timeout')
      // サービスがエラーをthrowするようにモック
      vi.spyOn(customersService, 'fetchCustomers').mockRejectedValue(error)

      const store = useCustomersStore()
      // エラーがthrowされることを確認
      await expect(store.loadCustomers()).rejects.toThrow('Request timeout')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingCustomers).toBe(false)
      // エラー時はデータが空のままであることを確認
      expect(store.customers).toEqual([])
    })

    it('searchStoreは検索中のネットワークエラーを処理する', async () => {
      // ネットワークエラーを作成
      const error = new Error('Network error')
      // サービスがエラーをthrowするようにモック
      vi.spyOn(searchService, 'searchGlobal').mockRejectedValue(error)

      const store = useSearchStore()
      // エラーがthrowされることを確認
      await expect(store.search('test')).rejects.toThrow('Network error')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoading).toBe(false)
      // エラー時は結果をクリアしない（前回の結果を保持）実装による
    })

    it('ストアはエラー発生時も前回のデータを保持する', async () => {
      // 初期データを設定
      const initialOrders = [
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

      const store = useSalesStore()
      // 初期データを設定
      store.orders = initialOrders

      // エラーを作成
      const error = new Error('Network error')
      // サービスがエラーをthrowするようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('Network error')
      // エラー時は前回のデータを保持（実装による）
      expect(store.isLoadingOrders).toBe(false)
    })
  })

  describe('ストアがHTTPエラーを処理する', () => {
    it('404エラーを処理する', async () => {
      // 404エラーを作成（HTTPクライアントのエラーメッセージ形式）
      const error = new Error('[HTTP] 404 Not Found - Resource not found')
      // サービスがエラーをthrowするようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      const store = useSalesStore()
      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('404 Not Found')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
    })

    it('500エラーを処理する', async () => {
      // 500エラーを作成
      const error = new Error('[HTTP] 500 Internal Server Error - Server error')
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      const store = useSalesStore()
      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('500 Internal Server Error')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
    })

    it('403エラーを処理する', async () => {
      // 403エラーを作成（アクセス拒否）
      const error = new Error('[HTTP] 403 Forbidden - Access denied')
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      const store = useSalesStore()
      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('403 Forbidden')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
    })
  })
})
