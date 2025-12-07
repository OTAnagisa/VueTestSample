/**
 * ストア + サービスの統合テスト
 * 
 * テスト内容:
 * - ストアとサービス層の統合動作
 * - サービス層をモックしてストアの動作をテスト
 * - エラーハンドリングの統合テスト
 * - computedプロパティの更新テスト
 * 
 * モック方法:
 * - サービス層（salesService）の関数をvi.spyOnでモック
 * - ストアのアクションは実際に実行される
 * - サービス層がモックされるため、実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - ストアがサービス層と正しく連携することを確認
 * - データフローが正しく動作することを確認
 * - エラーが適切に伝播されることを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import * as salesService from '@/services/salesService'
import type { SalesOrder } from '@/types/sales'

describe('ストア + サービスの統合テスト', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('salesStore + salesService - 受注ストアとサービスの統合', () => {
    it('サービスから受注データを読み込んでストアの状態を更新する', async () => {
      // テストデータの準備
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

      // ストアを取得
      const store = useSalesStore()
      // ストアのアクションを実行（サービスがモックされる）
      await store.loadOrders()

      // アサーション: ストアの状態が正しく更新されることを確認
      expect(store.orders).toEqual(mockOrders)
      expect(store.isLoadingOrders).toBe(false) // ローディング状態が解除される
      expect(salesService.fetchSalesOrders).toHaveBeenCalledOnce() // サービスが1回呼ばれたことを確認
    })

    it('サービスでエラーが発生した場合、適切にエラーを処理する', async () => {
      // エラーを作成
      const error = new Error('Service error')
      // サービスがエラーをthrowするようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockRejectedValue(error)

      const store = useSalesStore()
      // エラーがthrowされることを確認
      await expect(store.loadOrders()).rejects.toThrow('Service error')
      // エラー後もローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
      // エラー時はデータが空のままであることを確認
      expect(store.orders).toEqual([])
    })

    it('受注データが変更されるとcomputedプロパティが更新される', async () => {
      // テストデータの準備（複数のステータスを含む）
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
        {
          id: '2',
          orderNumber: 'SO-002',
          customer: 'B社',
          status: '新規',
          total: 200000,
          expectedDelivery: '2024-01-02',
          salesRep: '佐藤',
          createdAt: '2024-01-02',
          updatedAt: '2024-01-02',
        },
        {
          id: '3',
          orderNumber: 'SO-003',
          customer: 'C社',
          status: '完了',
          total: 300000,
          expectedDelivery: '2024-01-03',
          salesRep: '鈴木',
          createdAt: '2024-01-03',
          updatedAt: '2024-01-03',
        },
      ]

      // サービスをモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue(mockOrders)

      const store = useSalesStore()
      // データを読み込む
      await store.loadOrders()

      // computedプロパティ（statusCounts）が正しく計算されることを確認
      expect(store.statusCounts).toEqual({
        新規: 2,
        完了: 1,
      })
    })
  })
})
