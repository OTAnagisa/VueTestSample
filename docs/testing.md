# テスト実装方針

## テストピラミッド
- **単体テスト**（多い）  
  - ストア、サービス、ユーティリティ、コンポーネント単体のテストはすべて Vitest + Vue Testing Library を使用。  
  - 依存 API は `vi.mock` / `vi.spyOn` で差し替え、振る舞いの細部まで検証する。
- **結合テスト / ビューテスト**（中程度）  
  - `renderWithPlugins` ヘルパーで Vuetify・Pinia・Router を注入。  
  - ビューはストアやサービスをモックし、ユーザー操作～描画までのフローを確認。
- **E2E テスト**（最小限）  
  - Playwright を使用。HTTP 呼び出しは MSW によるモック。  
  - 主要ユーザーフロー（ダッシュボード表示 → 販売管理遷移など）のみを網羅。

## テストツール
- **Vitest**: テストランナー。`vitest.config.ts` で jsdom 環境と共通セットアップを設定。
- **Vue Testing Library**: UI テスト用。レンダリングは必ず `renderWithPlugins` を使用して Vuetify・Pinia などを自動登録。
- **Pinia テストユーティリティ**: `createTestingPinia` を使い、アクションのスパイ化や状態差し替えを行う。
- **MSW**: E2E での HTTP モック。`VITE_USE_MSW=true` のときに自動でワーカーが起動する。
- **Playwright**: `tests/e2e/` 配下にシナリオを追加。`npm run test:e2e` で実行。

## フォルダ構成
- `tests/unit/components/*.spec.ts` … 再利用コンポーネントのテスト
- `tests/unit/layouts/*.spec.ts` … レイアウトのテスト
- `tests/unit/views/*.spec.ts` … 各ページのテスト（ストアやサービスをモック）
- `tests/unit/services/*.spec.ts` … HTTP クライアントやサービス層のテスト
- `tests/e2e/*.spec.ts` … Playwright シナリオ
- `src/test/setup.ts` … Testing Library のクリーンアップや DOM ポリフィル
- `src/test/renderWithPlugins.ts` … Vuetify・Pinia・Router をまとめて適用するヘルパー

## ルールとベストプラクティス
1. **テスト名は振る舞いベースで記述**  
   - `it('renders ...')`, `it('emits ...')` など、期待する結果を読みやすく。
2. **UI テストはユーザー視点で検証**  
   - 可能な限り `getByRole` や `getByText` を利用してアクセシビリティセレクタで取得。
3. **ストア/サービスのモック**  
   - 単体テストでは `vi.mock`/`vi.spyOn` を使用。
   - ビューテストでは `createTestingPinia({ createSpy: () => vi.fn() })` でアクションをスパイ化し、必要な状態のみ上書きする。
4. **MSW の使い分け**  
   - 単体テストでは使用しない。E2E でのみ `VITE_USE_MSW=true` を設定（Playwright の webServer 設定で自動化済み）。
5. **スナップショットは使用しない**  
   - UI 変更に弱いため、テキストやロールによる検証に限定。
6. **テストデータの一貫性**  
   - 可能な限り `src/data` のダミーデータを再利用。E2E では MSW ハンドラが同データを返却。

## 実行コマンド
- `npm run test` … 単体/結合テスト一括実行
- `npm run test:watch` … ウォッチモード
- `npm run test:ui` … Vitest UI
- `npm run test:e2e` … Playwright（MSW 有効）
- `npm run test:e2e:report` … E2E レポート閲覧

## 新しいテストの追加手順
1. 対象コンポーネント/ビュー/ストアを理解し、必要な依存（ストア、サービス、router）を把握する。
2. `tests/unit/...` の該当カテゴリに `*.spec.ts` を追加。
3. `renderWithPlugins` でレンダリングし、必要なストアやルートをモック。
4. ユーザー操作（`fireEvent` や `userEvent`）および期待する表示/状態変更を検証。
5. 実装とテストをセットで PR し、`npm run test` を通してからレビューへ。



