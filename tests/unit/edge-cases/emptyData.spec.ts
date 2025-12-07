/**
 * 空データのエッジケーステスト
 * 
 * テスト内容:
 * - 空の配列データの処理
 * - null/undefinedデータの処理
 * - computedプロパティが空データを適切に処理するか
 * - ローディング状態が適切に管理されるか
 * 
 * モック方法:
 * - サービス層の関数をvi.spyOnでモック
 * - 空の配列やnullを返すようにモック
 * - 実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - 空データが適切に処理されることを確認
 * - アプリケーションがクラッシュしないことを確認
 * - computedプロパティが空データで正しく動作することを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import { useCustomersStore } from '@/stores/customersStore'
import { useInventoryStore } from '@/stores/inventoryStore'
import * as salesService from '@/services/salesService'
import * as customersService from '@/services/customersService'
import * as inventoryService from '@/services/inventoryService'

describe('エッジケース - 空データ', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('ストアが空データを処理する', () => {
    it('salesStoreは空の受注配列を処理する', async () => {
      // サービスが空の配列を返すようにモック
      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue([])

      const store = useSalesStore()
      // データを読み込む
      await store.loadOrders()

      // アサーション: 空の配列が正しく設定されることを確認
      expect(store.orders).toEqual([])
      // computedプロパティ（statusCounts）が空のオブジェクトになることを確認
      expect(store.statusCounts).toEqual({})
      // ローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
    })

    it('customersStoreは空の顧客配列を処理する', async () => {
      // サービスが空の配列を返すようにモック
      vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue([])

      const store = useCustomersStore()
      // データを読み込む
      await store.loadCustomers()

      // アサーション: 空の配列が正しく設定されることを確認
      expect(store.customers).toEqual([])
      // computedプロパティ（customersByStage）がすべて0になることを確認
      expect(store.customersByStage).toEqual({
        リード: 0,
        商談中: 0,
        契約中: 0,
        カスタマー: 0,
      })
      // ローディング状態が解除されることを確認
      expect(store.isLoadingCustomers).toBe(false)
    })

    it('inventoryStoreは空の商品配列を処理する', async () => {
      // サービスが空の配列を返すようにモック
      vi.spyOn(inventoryService, 'fetchInventoryProducts').mockResolvedValue([])

      const store = useInventoryStore()
      // データを読み込む
      await store.loadProducts()

      // アサーション: 空の配列が正しく設定されることを確認
      expect(store.products).toEqual([])
      // computedプロパティ（productStatusSummary）がすべて0になることを確認
      expect(store.productStatusSummary).toEqual({
        安定: 0,
        警告: 0,
        欠品: 0,
      })
      // computedプロパティ（totalInventoryValue）が0になることを確認
      expect(store.totalInventoryValue).toBe(0)
      // ローディング状態が解除されることを確認
      expect(store.isLoadingProducts).toBe(false)
    })
  })

  describe('ストアがnull/undefinedデータを処理する', () => {
    it('salesStoreはnullレスポンスを適切に処理する', async () => {
      // サービスがnullを返すようにモック（型安全性を無視）
      vi.spyOn(salesService, 'fetchSalesOrders').mockResolvedValue(null as any)

      const store = useSalesStore()
      // データを読み込む
      await store.loadOrders()

      // ストアは空配列として処理されるか、エラーが発生するかは実装による
      // 少なくともローディング状態が解除されることを確認
      expect(store.isLoadingOrders).toBe(false)
    })
  })
})
