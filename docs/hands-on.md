# 新メンバー向けハンズオン

## 事前準備
1. Node.js 20 以降をインストール。
2. リポジトリをクローンし、依存関係をインストール。
   ```bash
   git clone <repo-url>
   cd vue-test-sample
   npm install
   ```

## Step 1: ローカル環境でアプリを確認
```bash
npm run dev
```
- http://localhost:5173 を開き、ダッシュボードや各メニューを操作して構造を把握。
- `src/layouts/AppLayout.vue` を中心に、ナビゲーションやパンくずの挙動を確認。

## Step 2: テストの実行
- 全テスト実行
  ```bash
  npm run test
  ```
- ウォッチモードで失敗テストを修正しながら確認
  ```bash
  npm run test:watch
  ```
- E2E（MSW が自動で有効化される）
  ```bash
  npm run test:e2e
  ```

## Step 3: 小さな機能追加を試す
1. `src/modules/sales/views/SalesQuotesPage.vue` に新しい統計カード（例: 平均見積金額）を追加。
2. 追加した表示をカバーするテストを `tests/unit/views/SalesQuotesPage.spec.ts` に追記。
3. `npm run test` で全テストを通す。

## Step 4: API レイヤを理解する
1. `src/services/*.ts` を読み、`httpClient` の使い方を確認。
2. `msw` のハンドラ（`src/mocks/handlers.ts`）を参照し、E2E 時のレスポンスがどこから供給されているか把握。
3. 任意のサービスに異常系テストを追加し、`vi.spyOn` を使ったモックの書き方を体験。

## Step 5: ストアの拡張
1. `src/stores/salesStore.ts` に新しい getter（例: ステータス別件数）を追加。
2. `tests/unit/stores/salesStore.spec.ts` を新規作成し、getter の振る舞いを検証。

## Step 6: ドキュメントを確認・更新
- 設計方針: `docs/architecture.md`
- テスト方針: `docs/testing.md`
- 追加した機能があれば README またはドキュメントへ反映。

## チェックリスト
- [ ] `npm run dev` でアプリを起動し、基本画面を一通り確認した
- [ ] `npm run test` と `npm run test:e2e` が手元で成功する
- [ ] 1 つ以上のコンポーネント/ビュー/ストアにテストを追加し、パターンを理解した
- [ ] `msw`・`vi.mock` の使い分けに慣れた
- [ ] ドキュメントを読み、必要であれば追記できる状態になった

これらを実施すれば、プロジェクト開発フロー（実装 → テスト → ドキュメント）をスムーズに進められるようになります。



