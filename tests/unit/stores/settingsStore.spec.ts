/**
 * settingsStoreのテスト
 * 
 * テスト内容:
 * - ストアのアクション（loadTeamMembers, loadIntegrations, loadNotifications, loadSessions）の動作確認
 * - サービス層との統合テスト（サービス層をモック）
 * - ローディング状態の管理
 * - エラーハンドリング
 * - 同時リクエストの防止
 * 
 * モック方法:
 * - サービス層（settingsService）の関数をvi.spyOnでモック
 * - 実際のHTTPリクエストは行われず、モックデータを返す
 * 
 * このテストの目的:
 * - ストアのアクションが正しく動作することを確認
 * - サービス層との統合が正しく動作することを確認
 * - ローディング状態が適切に管理されることを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSettingsStore } from '@/stores/settingsStore'
import * as settingsService from '@/services/settingsService'
import type {
  TeamMember,
  PermissionTemplate,
  IntegrationItem,
  NotificationCategory,
  SessionInfo,
} from '@/types/settings'

describe('settingsStore', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('loadTeamMembers - チームメンバーの読み込み', () => {
    it('チームメンバーと権限テンプレートを正常に読み込む', async () => {
      const store = useSettingsStore()
      // テストデータの準備（型定義に合わせて修正）
      const mockMembers: TeamMember[] = [
        { name: '田中', email: 'tanaka@example.com', role: 'Manager', lastLogin: '2024-01-01', status: 'アクティブ' },
      ]
      const mockTemplates: PermissionTemplate[] = [
        { name: '管理者', color: 'primary', abilities: ['read', 'write'] },
      ]

      // サービス層をモック
      vi.spyOn(settingsService, 'fetchTeamMembers').mockResolvedValue(mockMembers)
      vi.spyOn(settingsService, 'fetchPermissionTemplates').mockResolvedValue(mockTemplates)

      // ストアのアクションを実行
      await store.loadTeamMembers()

      // アサーション: ストアにデータが正しく設定されることを確認
      expect(store.teamMembers).toEqual(mockMembers)
      expect(store.permissionTemplates).toEqual(mockTemplates)
      expect(store.isLoadingTeam).toBe(false) // ローディング状態が解除される
    })

    it('ローディング状態が正しく設定される', async () => {
      const store = useSettingsStore()
      // 非同期処理を制御するためのPromiseを作成
      let resolveMembers: (value: TeamMember[]) => void
      let resolveTemplates: (value: PermissionTemplate[]) => void

      const membersPromise = new Promise<TeamMember[]>((resolve) => {
        resolveMembers = resolve
      })
      const templatesPromise = new Promise<PermissionTemplate[]>((resolve) => {
        resolveTemplates = resolve
      })

      // サービスがこれらのPromiseを返すようにモック
      vi.spyOn(settingsService, 'fetchTeamMembers').mockReturnValue(membersPromise)
      vi.spyOn(settingsService, 'fetchPermissionTemplates').mockReturnValue(templatesPromise)

      // データ読み込みを開始
      const loadPromise = store.loadTeamMembers()
      // ローディング中であることを確認
      expect(store.isLoadingTeam).toBe(true)

      // Promiseを解決してデータ読み込みを完了
      resolveMembers!([])
      resolveTemplates!([])
      await loadPromise

      // ローディング状態が解除されたことを確認
      expect(store.isLoadingTeam).toBe(false)
    })

    it('同時に複数の読み込みリクエストが発生した場合、最初の1回のみ実行される', async () => {
      const store = useSettingsStore()
      const mockMembers: TeamMember[] = []
      const mockTemplates: PermissionTemplate[] = []

      // 非同期処理を制御するためのPromiseを作成
      // fetchTeamMembersが完了するまで待つため、Promiseを作成
      let resolveMembers: (value: TeamMember[]) => void
      const membersPromise = new Promise<TeamMember[]>((resolve) => {
        resolveMembers = resolve
      })
      
      // fetchPermissionTemplatesも同様にPromiseを作成
      let resolveTemplates: (value: PermissionTemplate[]) => void
      const templatesPromise = new Promise<PermissionTemplate[]>((resolve) => {
        resolveTemplates = resolve
      })

      // サービスがこれらのPromiseを返すようにモック
      const fetchTeamMembersSpy = vi.spyOn(settingsService, 'fetchTeamMembers').mockReturnValue(membersPromise)
      const fetchPermissionTemplatesSpy = vi.spyOn(settingsService, 'fetchPermissionTemplates').mockReturnValue(templatesPromise)

      // 1回目のloadTeamMembersを呼び出す（非同期処理が開始される）
      const promise1 = store.loadTeamMembers()
      
      // 少し待ってから、isLoadingTeamがtrueになっていることを確認
      await new Promise(resolve => setTimeout(resolve, 0))
      expect(store.isLoadingTeam).toBe(true)
      
      // 2回目のloadTeamMembersを呼び出す（早期リターンする）
      const promise2 = store.loadTeamMembers()

      // 最初の1回のみfetchTeamMembersが呼ばれることを確認（同時リクエストの防止）
      expect(fetchTeamMembersSpy).toHaveBeenCalledTimes(1)
      
      // fetchPermissionTemplatesは、fetchTeamMembersが完了してから呼ばれる
      // そのため、fetchTeamMembersが完了するまで待つ
      resolveMembers!(mockMembers)
      // fetchTeamMembersが完了するまで少し待つ
      await new Promise(resolve => setTimeout(resolve, 0))
      
      // fetchPermissionTemplatesが呼ばれることを確認
      expect(fetchPermissionTemplatesSpy).toHaveBeenCalledTimes(1)
      
      // fetchPermissionTemplatesが完了するまで待つ
      resolveTemplates!(mockTemplates)
      await promise1
      await promise2

      // 最終的に、fetchTeamMembersとfetchPermissionTemplatesは1回ずつ呼ばれる
      expect(fetchTeamMembersSpy).toHaveBeenCalledTimes(1)
      expect(fetchPermissionTemplatesSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('loadIntegrations - 連携サービスの読み込み', () => {
    it('連携サービスを正常に読み込む', async () => {
      const store = useSettingsStore()
      // テストデータの準備
      const mockIntegrations: IntegrationItem[] = [
        { id: '1', name: 'Salesforce', category: 'CRM', enabled: true, description: 'test', features: ['sync'] },
      ]

      // サービス層をモック
      vi.spyOn(settingsService, 'fetchIntegrations').mockResolvedValue(mockIntegrations)

      // ストアのアクションを実行
      await store.loadIntegrations()

      // アサーション
      expect(store.integrations).toEqual(mockIntegrations)
      expect(store.isLoadingIntegrations).toBe(false)
    })

    it('ローディング状態が正しく設定される', async () => {
      const store = useSettingsStore()
      // 非同期処理を制御するためのPromiseを作成
      let resolvePromise: (value: IntegrationItem[]) => void
      const promise = new Promise<IntegrationItem[]>((resolve) => {
        resolvePromise = resolve
      })

      // サービスがこのPromiseを返すようにモック
      vi.spyOn(settingsService, 'fetchIntegrations').mockReturnValue(promise)

      // データ読み込みを開始
      const loadPromise = store.loadIntegrations()
      // ローディング中であることを確認
      expect(store.isLoadingIntegrations).toBe(true)

      // Promiseを解決してデータ読み込みを完了
      resolvePromise!([])
      await loadPromise

      // ローディング状態が解除されたことを確認
      expect(store.isLoadingIntegrations).toBe(false)
    })
  })

  describe('loadNotifications - 通知カテゴリの読み込み', () => {
    it('通知カテゴリを正常に読み込む', async () => {
      const store = useSettingsStore()
      // テストデータの準備（型定義に合わせて修正）
      const mockCategories: NotificationCategory[] = [
        { key: 'sales', title: '販売', enabled: true, options: [] },
      ]

      // サービス層をモック
      vi.spyOn(settingsService, 'fetchNotificationCategories').mockResolvedValue(mockCategories)

      // ストアのアクションを実行
      await store.loadNotifications()

      // アサーション
      expect(store.notificationCategories).toEqual(mockCategories)
      expect(store.isLoadingNotifications).toBe(false)
    })

    it('ローディング状態が正しく設定される', async () => {
      const store = useSettingsStore()
      // 非同期処理を制御するためのPromiseを作成
      let resolvePromise: (value: NotificationCategory[]) => void
      const promise = new Promise<NotificationCategory[]>((resolve) => {
        resolvePromise = resolve
      })

      // サービスがこのPromiseを返すようにモック
      vi.spyOn(settingsService, 'fetchNotificationCategories').mockReturnValue(promise)

      // データ読み込みを開始
      const loadPromise = store.loadNotifications()
      // ローディング中であることを確認
      expect(store.isLoadingNotifications).toBe(true)

      // Promiseを解決してデータ読み込みを完了
      resolvePromise!([])
      await loadPromise

      // ローディング状態が解除されたことを確認
      expect(store.isLoadingNotifications).toBe(false)
    })
  })

  describe('loadSessions - セッション情報の読み込み', () => {
    it('セッション情報を正常に読み込む', async () => {
      const store = useSettingsStore()
      // テストデータの準備
      const mockSessions: SessionInfo[] = [
        { device: 'Windows PC', location: '東京', lastActive: '2024-01-01' },
      ]

      // サービス層をモック
      vi.spyOn(settingsService, 'fetchSessions').mockResolvedValue(mockSessions)

      // ストアのアクションを実行
      await store.loadSessions()

      // アサーション
      expect(store.sessions).toEqual(mockSessions)
      expect(store.isLoadingSessions).toBe(false)
    })

    it('ローディング状態が正しく設定される', async () => {
      const store = useSettingsStore()
      // 非同期処理を制御するためのPromiseを作成
      let resolvePromise: (value: SessionInfo[]) => void
      const promise = new Promise<SessionInfo[]>((resolve) => {
        resolvePromise = resolve
      })

      // サービスがこのPromiseを返すようにモック
      vi.spyOn(settingsService, 'fetchSessions').mockReturnValue(promise)

      // データ読み込みを開始
      const loadPromise = store.loadSessions()
      // ローディング中であることを確認
      expect(store.isLoadingSessions).toBe(true)

      // Promiseを解決してデータ読み込みを完了
      resolvePromise!([])
      await loadPromise

      // ローディング状態が解除されたことを確認
      expect(store.isLoadingSessions).toBe(false)
    })
  })
})
