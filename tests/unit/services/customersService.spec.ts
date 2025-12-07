/**
 * customersServiceのテスト
 * 
 * テスト内容:
 * - サービス層の関数（fetchCustomers, fetchSupportTickets）の動作確認
 * - 環境変数に応じた動作（デモデータ vs API呼び出し）
 * - HTTPクライアントとの統合テスト（httpClientをモック）
 * - エラーハンドリング
 * 
 * モック方法:
 * - httpClientのgetメソッドをvi.spyOnでモック
 * - 環境変数をvi.stubEnvで設定
 * - 実際のHTTPリクエストは行われず、モックデータを返す
 * 
 * 環境変数のテスト:
 * - VITE_API_BASE_URLが未設定: デモデータを返す
 * - VITE_API_BASE_URLが設定: HTTPクライアントを使用
 * - VITE_USE_MSWがtrue: HTTPクライアントを使用（MSWを使用する場合）
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchCustomers, fetchSupportTickets } from '@/services/customersService'
import { httpClient } from '@/services/httpClient'
import { customerSummariesDemo, supportTicketsDemo } from '@/data/customersDemo'
import type { CustomerSummary, SupportTicket } from '@/types/customers'

describe('customersService', () => {
  // 各テストの前にモックをクリアし、環境変数をリセット
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs() // すべての環境変数のスタブを解除
  })

  // 各テストの後に環境変数をリセット
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('fetchCustomers - 顧客データの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchCustomers()

      // デモデータが返されることを確認
      expect(result).toEqual(customerSummariesDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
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
      ]

      // HTTPクライアントのgetメソッドをモック
      // 実際のHTTPリクエストは行われず、モックデータを返す
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockCustomers)

      // サービス関数を実行
      const result = await fetchCustomers()

      // アサーション
      expect(result).toEqual(mockCustomers)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/customers')
    })

    it('HTTPクライアントでエラーが発生した場合、エラーをthrowする', async () => {
      // 環境変数を設定
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // エラーを作成
      const error = new Error('Network error')

      // HTTPクライアントがエラーをthrowするようにモック
      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      // エラーがthrowされることを確認
      await expect(fetchCustomers()).rejects.toThrow('Network error')
    })
  })

  describe('fetchSupportTickets - サポートチケットデータの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchSupportTickets()

      // デモデータが返されることを確認
      expect(result).toEqual(supportTicketsDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockTickets: SupportTicket[] = [
        {
          id: '1',
          title: '問題発生',
          customer: 'A社',
          description: '問題の説明',
          owner: '田中',
          priority: '高',
          status: '対応中',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockTickets)

      // サービス関数を実行
      const result = await fetchSupportTickets()

      // アサーション
      expect(result).toEqual(mockTickets)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/support/tickets')
    })

    it('HTTPクライアントでエラーが発生した場合、エラーをthrowする', async () => {
      // 環境変数を設定
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // エラーを作成
      const error = new Error('Network error')

      // HTTPクライアントがエラーをthrowするようにモック
      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      // エラーがthrowされることを確認
      await expect(fetchSupportTickets()).rejects.toThrow('Network error')
    })
  })
})
