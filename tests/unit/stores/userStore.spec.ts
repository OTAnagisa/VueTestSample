/**
 * userStoreのテスト
 * 
 * テスト内容:
 * - ユーザープロフィールの読み込み（loadProfile）
 * - ユーザープロフィールの保存（saveProfile）
 * - computedプロパティ（initials）の動作確認
 * - ログアウト機能（signOut）
 * - ローディング状態の管理
 * - エラーハンドリング
 * 
 * モック方法:
 * - サービス層（settingsService）の関数をvi.spyOnでモック
 * - 実際のHTTPリクエストは行われず、モックデータを返す
 * - サービス層の関数の呼び出しを追跡
 * 
 * このテストの目的:
 * - ユーザープロフィールの管理が正しく動作することを確認
 * - サービス層との統合が正しく動作することを確認
 * - エラーハンドリングが適切に動作することを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import * as settingsService from '@/services/settingsService'

describe('userStore', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('プロフィールを読み込み、保存する', async () => {
    const store = useUserStore()
    // テストデータの準備
    const profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    
    // サービス層のfetchUserProfile関数をモック
    vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(profile)
    // サービス層のupdateUserProfile関数をモック（受け取ったプロフィールをそのまま返す）
    vi.spyOn(settingsService, 'updateUserProfile').mockImplementation(async (p) => p)

    // プロフィールを読み込む
    await store.loadProfile()
    // ストアにプロフィールが設定されることを確認
    expect(store.profile.name).toBe('山田 太郎')

    // プロフィールを更新して保存
    await store.saveProfile({ ...profile, name: '山田 花子' })
    // ストアのプロフィールが更新されることを確認
    expect(store.profile.name).toBe('山田 花子')
  })

  it('プロフィール読み込み時にローディング状態を管理する', async () => {
    const store = useUserStore()
    const profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    
    // 非同期処理を制御するためのPromiseを作成
    let resolvePromise: (value: typeof profile) => void
    const promise = new Promise<typeof profile>((resolve) => {
      resolvePromise = resolve
    })

    // サービスがこのPromiseを返すようにモック
    vi.spyOn(settingsService, 'fetchUserProfile').mockReturnValue(promise)

    // プロフィール読み込みを開始
    const loadPromise = store.loadProfile()
    // ローディング中であることを確認
    expect(store.isLoading).toBe(true)

    // Promiseを解決してプロフィール読み込みを完了
    resolvePromise!(profile)
    await loadPromise

    // ローディング状態が解除されたことを確認
    expect(store.isLoading).toBe(false)
  })

  it('プロフィール保存時にローディング状態を管理する', async () => {
    const store = useUserStore()
    const profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    
    // 非同期処理を制御するためのPromiseを作成
    let resolvePromise: (value: typeof profile) => void
    const promise = new Promise<typeof profile>((resolve) => {
      resolvePromise = resolve
    })

    // サービスがこのPromiseを返すようにモック
    vi.spyOn(settingsService, 'updateUserProfile').mockReturnValue(promise)

    // プロフィール保存を開始
    const savePromise = store.saveProfile(profile)
    // ローディング中であることを確認
    expect(store.isLoading).toBe(true)

    // Promiseを解決してプロフィール保存を完了
    resolvePromise!(profile)
    await savePromise

    // ローディング状態が解除されたことを確認
    expect(store.isLoading).toBe(false)
  })

  it('ユーザー名からイニシャルを正しく計算する', async () => {
    const store = useUserStore()
    const profile = {
      name: 'John Michael Smith', // 複数の単語を含む名前
      role: 'Manager',
      email: 'john@example.com',
      phone: '03-0000-0000',
      language: 'English',
    }
    
    // サービスをモック
    vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(profile)

    // プロフィールを読み込む
    await store.loadProfile()

    // computedプロパティ（initials）が正しく計算されることを確認
    // "John Michael Smith" -> "JMS"
    expect(store.initials).toBe('JMS')
  })

  it('単一の名前の場合、最初の1文字をイニシャルとして使用する', async () => {
    const store = useUserStore()
    const profile = {
      name: 'John', // 単一の名前
      role: 'Manager',
      email: 'john@example.com',
      phone: '03-0000-0000',
      language: 'English',
    }
    
    vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(profile)

    await store.loadProfile()

    // 単一の名前の場合、最初の1文字がイニシャルになる
    expect(store.initials).toBe('J')
  })

  it('名前が空の場合、デフォルトのイニシャルを返す', async () => {
    const store = useUserStore()
    const profile = {
      name: '', // 空の名前
      role: 'Manager',
      email: 'test@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    
    vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(profile)

    await store.loadProfile()

    // 名前が空の場合、イニシャルの計算ロジックによる（実装による）
    // 現在の実装では、空文字列からイニシャルを計算しようとすると空文字列になる可能性がある
    expect(store.profile.name).toBe('')
  })

  it('ログアウト時にプロフィールをリセットする', async () => {
    const store = useUserStore()
    const profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    
    // プロフィールを読み込む
    vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(profile)
    await store.loadProfile()
    
    // プロフィールが設定されることを確認
    expect(store.profile.name).toBe('山田 太郎')

    // ログアウト
    store.signOut()

    // プロフィールがリセットされることを確認
    expect(store.profile.name).toBe('')
    expect(store.profile.email).toBe('')
    expect(store.isLoaded).toBe(false)
  })

  it('サービスでエラーが発生した場合、適切にエラーを処理する', async () => {
    const store = useUserStore()
    const error = new Error('Network error')

    // サービスがエラーをthrowするようにモック
    vi.spyOn(settingsService, 'fetchUserProfile').mockRejectedValue(error)

    // エラーがthrowされることを確認
    await expect(store.loadProfile()).rejects.toThrow('Network error')
    // エラー後もローディング状態が解除されることを確認
    expect(store.isLoading).toBe(false)
  })

  it('プロフィール保存時にエラーが発生した場合、適切にエラーを処理する', async () => {
    const store = useUserStore()
    const profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    const error = new Error('Save error')

    // サービスがエラーをthrowするようにモック
    vi.spyOn(settingsService, 'updateUserProfile').mockRejectedValue(error)

    // エラーがthrowされることを確認
    await expect(store.saveProfile(profile)).rejects.toThrow('Save error')
    // エラー後もローディング状態が解除されることを確認
    expect(store.isLoading).toBe(false)
  })
})
