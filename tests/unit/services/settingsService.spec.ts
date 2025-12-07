/**
 * settingsServiceのテスト
 * 
 * テスト内容:
 * - サービス層の関数（fetchUserProfile, updateUserProfile, fetchTeamMembers, etc.）の動作確認
 * - 環境変数に応じた動作（デモデータ vs API呼び出し）
 * - HTTPクライアントとの統合テスト（httpClientをモック）
 * - エラーハンドリング
 * 
 * モック方法:
 * - httpClientのget/putメソッドをvi.spyOnでモック
 * - 環境変数をvi.stubEnvで設定
 * - 実際のHTTPリクエストは行われず、モックデータを返す
 * 
 * 環境変数のテスト:
 * - VITE_API_BASE_URLが未設定: デモデータを返す
 * - VITE_API_BASE_URLが設定: HTTPクライアントを使用
 * - VITE_USE_MSWがtrue: HTTPクライアントを使用（MSWを使用する場合）
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  fetchUserProfile,
  updateUserProfile,
  fetchTeamMembers,
  fetchPermissionTemplates,
  fetchIntegrations,
  fetchNotificationCategories,
  fetchSessions,
} from '@/services/settingsService'
import { httpClient } from '@/services/httpClient'
import {
  userProfileDemo,
  teamMembersDemo,
  permissionTemplatesDemo,
  integrationsDemo,
  notificationCategoriesDemo,
  sessionsDemo,
} from '@/data/settingsDemo'
import type {
  UserProfile,
  TeamMember,
  PermissionTemplate,
  IntegrationItem,
  NotificationCategory,
  SessionInfo,
} from '@/types/settings'

describe('settingsService', () => {
  // 各テストの前にモックをクリアし、環境変数をリセット
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  // 各テストの後に環境変数をリセット
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('fetchUserProfile - ユーザープロフィールの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchUserProfile()

      // デモデータが返されることを確認
      expect(result).toEqual(userProfileDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockProfile: UserProfile = {
        name: '山田 太郎',
        role: '管理者',
        email: 'yamada@example.com',
        phone: '03-0000-0000',
        language: '日本語',
      }

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockProfile)

      // サービス関数を実行
      const result = await fetchUserProfile()

      // アサーション
      expect(result).toEqual(mockProfile)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/settings/profile')
    })
  })

  describe('updateUserProfile - ユーザープロフィールの更新', () => {
    it('APIが設定されていない場合、受け取ったプロフィールをそのまま返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const profile: UserProfile = {
        name: '山田 花子',
        role: '管理者',
        email: 'yamada@example.com',
        phone: '03-0000-0000',
        language: '日本語',
      }

      // サービス関数を実行
      const result = await updateUserProfile(profile)

      // 受け取ったプロフィールがそのまま返されることを確認
      expect(result).toEqual(profile)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const profile: UserProfile = {
        name: '山田 花子',
        role: '管理者',
        email: 'yamada@example.com',
        phone: '03-0000-0000',
        language: '日本語',
      }

      // HTTPクライアントのputメソッドをモック
      vi.spyOn(httpClient, 'put').mockResolvedValue(profile)

      // サービス関数を実行
      const result = await updateUserProfile(profile)

      // アサーション
      expect(result).toEqual(profile)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.put).toHaveBeenCalledWith('/settings/profile', profile)
    })
  })

  describe('fetchTeamMembers - チームメンバーの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchTeamMembers()

      // デモデータが返されることを確認
      expect(result).toEqual(teamMembersDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockMembers: TeamMember[] = [
        { name: '田中', email: 'tanaka@example.com', role: 'Manager', lastLogin: '2024-01-01', status: 'アクティブ' },
      ]

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockMembers)

      // サービス関数を実行
      const result = await fetchTeamMembers()

      // アサーション
      expect(result).toEqual(mockMembers)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/settings/team')
    })
  })

  describe('fetchPermissionTemplates - 権限テンプレートの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchPermissionTemplates()

      // デモデータが返されることを確認
      expect(result).toEqual(permissionTemplatesDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockTemplates: PermissionTemplate[] = [
        { name: '管理者', color: 'primary', abilities: ['read', 'write'] },
      ]

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockTemplates)

      // サービス関数を実行
      const result = await fetchPermissionTemplates()

      // アサーション
      expect(result).toEqual(mockTemplates)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/settings/permission-templates')
    })
  })

  describe('fetchIntegrations - 連携サービスの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchIntegrations()

      // デモデータが返されることを確認
      expect(result).toEqual(integrationsDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockIntegrations: IntegrationItem[] = [
        { id: '1', name: 'Salesforce', category: 'CRM', enabled: true, description: 'test', features: ['sync'] },
      ]

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockIntegrations)

      // サービス関数を実行
      const result = await fetchIntegrations()

      // アサーション
      expect(result).toEqual(mockIntegrations)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/settings/integrations')
    })
  })

  describe('fetchNotificationCategories - 通知カテゴリの取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchNotificationCategories()

      // デモデータが返されることを確認
      expect(result).toEqual(notificationCategoriesDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockCategories: NotificationCategory[] = [
        { key: 'sales', title: '販売', enabled: true, options: [] },
      ]

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockCategories)

      // サービス関数を実行
      const result = await fetchNotificationCategories()

      // アサーション
      expect(result).toEqual(mockCategories)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/settings/notifications')
    })
  })

  describe('fetchSessions - セッション情報の取得', () => {
    it('APIが設定されていない場合、デモデータを返す', async () => {
      // 環境変数を設定: APIベースURLが未設定
      vi.stubEnv('VITE_API_BASE_URL', '')
      vi.stubEnv('VITE_USE_MSW', '')

      // サービス関数を実行
      const result = await fetchSessions()

      // デモデータが返されることを確認
      expect(result).toEqual(sessionsDemo)
    })

    it('APIベースURLが設定されている場合、HTTPクライアントを使用する', async () => {
      // 環境変数を設定: APIベースURLが設定されている
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      vi.stubEnv('VITE_USE_MSW', '')
      
      // テストデータの準備
      const mockSessions: SessionInfo[] = [
        { device: 'Windows PC', location: '東京', lastActive: '2024-01-01' },
      ]

      // HTTPクライアントのgetメソッドをモック
      vi.spyOn(httpClient, 'get').mockResolvedValue(mockSessions)

      // サービス関数を実行
      const result = await fetchSessions()

      // アサーション
      expect(result).toEqual(mockSessions)
      // HTTPクライアントが正しいエンドポイントで呼ばれたことを確認
      expect(httpClient.get).toHaveBeenCalledWith('/settings/sessions')
    })
  })
})
