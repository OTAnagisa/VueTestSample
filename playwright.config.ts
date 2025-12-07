/**
 * Playwright E2Eテストの設定ファイル
 * 
 * この設定ファイルは、E2Eテストの実行環境を設定します。
 * - テストディレクトリ: ./tests/e2e
 * - 開発サーバー: http://localhost:3000 (Viteのデフォルトポート)
 * - ブラウザ: Chromium (デスクトップChrome)
 * - タイムアウト: 30秒
 * 
 * 開発サーバー:
 * - E2Eテスト実行時に自動的に開発サーバーを起動
 * - VITE_USE_MSW=trueを設定（MSWを使用する場合）
 * - 既存のサーバーがあれば再利用
 */

import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  // テストディレクトリのパス
  testDir: './tests/e2e',
  // テストのタイムアウト時間（30秒）
  timeout: 30 * 1000,
  // アサーションのタイムアウト時間（5秒）
  expect: { timeout: 5000 },
  // テストを並列実行するかどうか
  fullyParallel: true,
  // レポートの設定
  reporter: [['list'], ['html', { open: 'never' }]],
  // テスト実行時のデフォルト設定
  use: {
    // ベースURL（開発サーバーのURL）
    baseURL: 'http://localhost:3000',
    // トレース（最初のリトライ時に記録）
    trace: 'on-first-retry',
    // スクリーンショット（失敗時のみ）
    screenshot: 'only-on-failure',
    // ビデオ（失敗時のみ保持）
    video: 'retain-on-failure',
  },
  // プロジェクト設定（ブラウザの種類）
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // 開発サーバーの設定
  webServer: {
    // 開発サーバーを起動するコマンド
    command: 'npm run dev',
    // 開発サーバーのURL
    url: 'http://localhost:3000',
    // 既存のサーバーがあれば再利用
    reuseExistingServer: true,
    // サーバー起動のタイムアウト時間（120秒）
    timeout: 120000,
    // 環境変数
    env: {
      // MSWを使用する場合に設定
      VITE_USE_MSW: 'true',
    },
  },
})

