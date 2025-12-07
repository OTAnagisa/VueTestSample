/**
 * 同時リクエストのエッジケーステスト
 * 
 * テスト内容:
 * - 同時に複数のリクエストが発生した場合の処理
 * - ストアが同時リクエストを防止する機能
 * - 連続したリクエストの処理
 * - レースコンディションの防止
 * 
 * モック方法:
 * - サービス層の関数をvi.spyOnでモック
 * - Promiseを使用して非同期処理を制御
 * - 実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - 同時リクエストが適切に処理されることを確認
 * - レースコンディションが発生しないことを確認
 * - ストアが同時リクエストを防止する機能をテスト
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import { useCustomersStore } from '@/stores/customersStore'
import * as salesService from '@/services/salesService'
import * as customersService from '@/services/customersService'
import type { SalesOrder } from '@/types/sales'

describe('エッジケース - 同時リクエスト', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('ストアが同時リクエストを防止する', () => {
    it('salesStoreは同時に複数のloadOrders呼び出しを防止する', async () => {
      // 非同期処理を制御するためのPromiseを作成
      let resolveFirst: (value: SalesOrder[]) => void
      const firstPromise = new Promise<SalesOrder[]>((resolve) => {
        resolveFirst = resolve
      })

      // サービスがこのPromiseを返すようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockReturnValue(firstPromise)

      const store = useSalesStore()
      // 2回連続でloadOrdersを呼び出す
      const promise1 = store.loadOrders()
      const promise2 = store.loadOrders() // 2回目の呼び出し

      // 最初の1回のみサービスが呼ばれることを確認（同時リクエストの防止）
      expect(salesService.fetchSalesOrders).toHaveBeenCalledTimes(1)

      // Promiseを解決
      resolveFirst!([])
      await promise1
      await promise2
    })

    it('customersStoreは同時に複数のloadCustomers呼び出しを防止する', async () => {
      // 非同期処理を制御するためのPromiseを作成
      let resolveFirst: (value: any[]) => void
      const firstPromise = new Promise<any[]>((resolve) => {
        resolveFirst = resolve
      })

      // サービスがこのPromiseを返すようにモック
      vi.spyOn(customersService, 'fetchCustomers').mockReturnValue(firstPromise)

      const store = useCustomersStore()
      // 2回連続でloadCustomersを呼び出す
      store.loadCustomers()
      store.loadCustomers() // 2回目の呼び出し

      // 最初の1回のみサービスが呼ばれることを確認（同時リクエストの防止）
      expect(customersService.fetchCustomers).toHaveBeenCalledTimes(1)

      // Promiseを解決
      resolveFirst!([])
    })

    it('ストアは連続したリクエストを正しく処理する', async () => {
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

      // サービスをモック（即座に解決）
      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue(mockOrders)

      const store = useSalesStore()
      // 連続してloadOrdersを呼び出す（前のリクエストが完了した後）
      await store.loadOrders()
      await store.loadOrders()
      await store.loadOrders()

      // 各呼び出しでサービスが呼ばれることを確認（前のリクエストが完了した後）
      expect(salesService.fetchSalesOrders).toHaveBeenCalledTimes(3)
    })
  })
})
