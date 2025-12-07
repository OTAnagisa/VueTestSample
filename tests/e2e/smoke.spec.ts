/**
 * E2Eスモークテスト
 * 
 * テスト内容:
 * - ダッシュボードページの表示
 * - ナビゲーションの動作（販売管理 > 受注一覧）
 * - ページの基本的な要素の表示
 * 
 * テスト方法:
 * - Playwrightを使用してブラウザで実際のアプリケーションを操作
 * - 開発サーバーが自動的に起動される（playwright.config.tsで設定）
 * - 実際のDOM操作とユーザーインタラクションをテスト
 * 
 * このテストの目的:
 * - アプリケーションの基本的な動作を確認
 * - ナビゲーションが正しく動作することを確認
 * - ページの主要な要素が表示されることを確認
 * 
 * 注意:
 * - E2Eテストは時間がかかるため、最小限のテストのみを実装
 * - 詳細なテストは単体テストで行う（テストピラミッドの原則）
 */

import { test, expect } from '@playwright/test'

test('ダッシュボードを読み込んで受注一覧ページにナビゲーションする', async ({ page }) => {
  // ルートパス（ダッシュボード）にアクセス
  await page.goto('/')

  // アプリバーとダッシュボードの見出しが表示されることを確認
  await expect(page.getByRole('heading', { name: 'ダッシュボード' })).toBeVisible()

  // ナビゲーションメニューから「販売管理」をクリック
  await page.getByText('販売管理').click()
  // 「受注一覧」をクリック
  await page.getByText('受注一覧').click()

  // 受注一覧ページのテーブルヘッダーが表示されることを確認
  await expect(page.getByText('受注番号')).toBeVisible()
  await expect(page.getByText('顧客名')).toBeVisible()
})
