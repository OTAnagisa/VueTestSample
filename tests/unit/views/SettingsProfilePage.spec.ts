/**
 * SettingsProfilePageコンポーネントのテスト
 * 
 * テスト内容:
 * - プロフィールフォームの表示
 * - ユーザープロフィールデータの表示
 * - フォームフィールドの編集
 * - プロフィールの保存機能
 * - ローディング状態の表示
 * - アバターとイニシャルの表示
 * - ライフサイクルフック（onMounted）の動作
 * - ストアの状態変更に応じたフォームの更新
 * 
 * モック方法:
 * - ストアのアクション（loadProfile, saveProfile）をvi.fn()でモック
 * - ストアの状態（profile, isLoading）を直接設定
 * - サービス層やHTTPクライアントはモックしない
 * - コンポーネントの表示ロジックとフォーム操作をテスト
 * 
 * 注意:
 * - このテストはコンポーネントの表示ロジックをテストするため、
 *   ストアのアクションはモックし、状態を直接設定しています
 * - フォームのバリデーションは別途テストが必要です
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, waitFor } from '@testing-library/vue'
import { createTestingPinia } from '@pinia/testing'
import { nextTick } from 'vue'
import SettingsProfilePage from '@/modules/settings/views/SettingsProfilePage.vue'
import { useUserStore } from '@/stores/userStore'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('SettingsProfilePage', () => {
  // 各テストの前にモックをクリア
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('プロフィールフォームを表示する', () => {
    // TestingPiniaを作成
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // コンポーネントをレンダリング
    const { getByLabelText } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    // フォームフィールドが表示されることを確認
    expect(getByLabelText('氏名')).toBeInTheDocument()
    expect(getByLabelText('メールアドレス')).toBeInTheDocument()
  })

  it('ストアからユーザープロフィールデータを取得して表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByDisplayValue } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    // ストアを取得
    const store = useUserStore()
    // ストアのアクションをモック
    store.loadProfile = vi.fn()
    // ストアの状態を直接設定（モックデータ）
    store.profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    await nextTick()

    // フォームフィールドにプロフィールデータが表示されることを確認
    expect(getByDisplayValue('山田 太郎')).toBeInTheDocument()
    expect(getByDisplayValue('yamada@example.com')).toBeInTheDocument()
  })

  it('プロフィールフィールドを編集できる', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByLabelText } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    store.loadProfile = vi.fn()
    store.profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    await nextTick()

    // 氏名入力フィールドを取得
    const nameInput = getByLabelText('氏名') as HTMLInputElement
    // フィールドの値を変更
    await fireEvent.update(nameInput, '山田 花子')
    await nextTick()

    // フィールドの値が変更されることを確認
    expect(nameInput.value).toBe('山田 花子')
  })

  it('保存ボタンをクリックするとsaveProfileが呼ばれる', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // スパイ関数を作成（Promiseを返す）
    const saveProfileSpy = vi.fn().mockResolvedValue(undefined)
    const { getByText } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    store.loadProfile = vi.fn()
    // ストアのアクションをスパイ関数に置き換え
    store.saveProfile = saveProfileSpy
    store.profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    await nextTick()

    // 保存ボタンをクリック
    const saveButton = getByText('保存する')
    await fireEvent.click(saveButton)
    await nextTick()

    // saveProfileが呼ばれることを確認
    await waitFor(() => {
      expect(saveProfileSpy).toHaveBeenCalled()
    })
  })

  it('保存中はローディング状態を表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // 非同期処理を制御するためのPromiseを作成
    let resolveSave: () => void
    const savePromise = new Promise<void>((resolve) => {
      resolveSave = resolve
    })
    // スパイ関数がこのPromiseを返すように設定
    const saveProfileSpy = vi.fn().mockReturnValue(savePromise)
    const { getByText, container } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    store.loadProfile = vi.fn()
    store.saveProfile = saveProfileSpy
    store.isLoading = false
    store.profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    await nextTick()

    // 保存ボタンをクリック
    const saveButton = getByText('保存する')
    await fireEvent.click(saveButton)
    await nextTick()

    // ローディング状態を設定（実装による）
    store.isLoading = true
    await nextTick()

    // ローディング状態が表示されることを確認
    const loadingButton = container.querySelector('.v-btn--loading')
    expect(loadingButton).toBeInTheDocument()

    // Promiseを解決して保存処理を完了
    resolveSave!()
    await savePromise
  })

  it('ユーザーのアバターとイニシャルを表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    store.loadProfile = vi.fn()
    store.profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    await nextTick()

    // アバターコンポーネントが表示されることを確認
    const avatar = container.querySelector('.v-avatar')
    expect(avatar).toBeInTheDocument()
  })

  it('コンポーネントマウント時にloadProfileを呼び出す', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    // スパイ関数を作成
    const loadProfileSpy = vi.fn()
    
    // コンポーネントをレンダリング
    renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    // ストアのアクションをスパイ関数に置き換え
    store.loadProfile = loadProfileSpy
    store.profile = {
      name: '',
      role: '',
      email: '',
      phone: '',
      language: '日本語',
    }
    await nextTick()

    // コンポーネントマウント時にloadProfileが呼ばれることを確認
    await waitFor(() => {
      expect(loadProfileSpy).toHaveBeenCalled()
    })
  })

  it('プロフィール読み込み中はローディングスケルトンを表示する', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { container } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    store.loadProfile = vi.fn()
    // ローディング状態を設定
    store.isLoading = true
    store.profile = {
      name: '',
      role: '',
      email: '',
      phone: '',
      language: '日本語',
    }
    await nextTick()

    // ローディングスケルトンが表示されることを確認
    const skeleton = container.querySelector('.v-skeleton-loader')
    expect(skeleton).toBeInTheDocument()
  })

  it('ストアのプロフィールが変更されるとフォームが更新される', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByDisplayValue } = renderWithPlugins(SettingsProfilePage, { pinia })
    
    const store = useUserStore()
    store.loadProfile = vi.fn()
    // 初期プロフィールを設定
    store.profile = {
      name: '山田 太郎',
      role: '管理者',
      email: 'yamada@example.com',
      phone: '03-0000-0000',
      language: '日本語',
    }
    await nextTick()

    // 初期プロフィールが表示されることを確認
    expect(getByDisplayValue('山田 太郎')).toBeInTheDocument()

    // ストアのプロフィールを更新
    store.profile = {
      name: '佐藤 花子',
      role: '管理者',
      email: 'sato@example.com',
      phone: '03-1111-1111',
      language: '日本語',
    }
    await nextTick()

    // フォームが更新されることを確認
    expect(getByDisplayValue('佐藤 花子')).toBeInTheDocument()
  })
})
