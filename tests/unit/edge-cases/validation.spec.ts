/**
 * バリデーションと入力処理のエッジケーステスト
 * 
 * テスト内容:
 * - 空のプロフィールデータの処理
 * - 特殊文字を含むプロフィールデータの処理
 * - イニシャルの計算（複数の単語、単一の単語）
 * - 入力データのサニタイズ
 * 
 * モック方法:
 * - サービス層の関数をvi.spyOnでモック
 * - 様々な形式のデータを返すようにモック
 * - 実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - 様々な形式の入力データが適切に処理されることを確認
 * - イニシャルの計算が正しく動作することを確認
 * - 特殊文字が適切に処理されることを確認
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '@/stores/userStore'
import * as settingsService from '@/services/settingsService'
import type { UserProfile } from '@/types/settings'

describe('エッジケース - バリデーションと入力処理', () => {
  // 各テストの前に新しいPiniaインスタンスを作成
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('userStoreのバリデーション', () => {
    it('空のプロフィールデータを処理する', async () => {
      // 空のプロフィールデータを準備
      const mockProfile: UserProfile = {
        name: '',
        role: '',
        email: '',
        phone: '',
        language: '日本語',
      }

      // サービスをモック
      vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(mockProfile)

      const store = useUserStore()
      // プロフィールを読み込む
      await store.loadProfile()

      // 空のデータが正しく設定されることを確認
      expect(store.profile.name).toBe('')
      expect(store.profile.email).toBe('')
    })

    it('特殊文字を含むプロフィールデータを処理する', async () => {
      // 特殊文字を含むプロフィールデータを準備
      const mockProfile: UserProfile = {
        name: '山田 太郎&<script>', // HTMLタグや特殊文字を含む
        role: '管理者',
        email: 'test+tag@example.com', // メールアドレスに+を含む
        phone: '+81-3-1234-5678', // 電話番号に+を含む
        language: '日本語',
      }

      // サービスをモック
      vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(mockProfile)

      const store = useUserStore()
      // プロフィールを読み込む
      await store.loadProfile()

      // 特殊文字が正しく保存されることを確認
      expect(store.profile.name).toBe('山田 太郎&<script>')
      expect(store.profile.email).toBe('test+tag@example.com')
    })

    it('複数の単語を含む名前からイニシャルを計算する', async () => {
      // 複数の単語を含む名前のプロフィールデータを準備
      const mockProfile: UserProfile = {
        name: 'John Michael Smith', // 3つの単語
        role: 'Manager',
        email: 'john@example.com',
        phone: '03-0000-0000',
        language: 'English',
      }

      // サービスをモック
      vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(mockProfile)

      const store = useUserStore()
      // プロフィールを読み込む
      await store.loadProfile()

      // computedプロパティ（initials）が正しく計算されることを確認
      // "John Michael Smith" -> "JMS"
      expect(store.initials).toBe('JMS')
    })

    it('単一の単語の名前からイニシャルを計算する', async () => {
      // 単一の単語の名前のプロフィールデータを準備
      const mockProfile: UserProfile = {
        name: 'John', // 1つの単語
        role: 'Manager',
        email: 'john@example.com',
        phone: '03-0000-0000',
        language: 'English',
      }

      // サービスをモック
      vi.spyOn(settingsService, 'fetchUserProfile').mockResolvedValue(mockProfile)

      const store = useUserStore()
      // プロフィールを読み込む
      await store.loadProfile()

      // computedプロパティ（initials）が正しく計算されることを確認
      // "John" -> "J"
      expect(store.initials).toBe('J')
    })
  })
})
