# 業務アプリケーション UI テンプレート

本プロジェクトは Vue 3 + Vuetify 3 をベースにした業務向け管理ダッシュボードです。ダッシュボード、販売管理、顧客管理、在庫管理、分析、設定といった典型的な業務モジュールを一体化したサンプルとして構築しており、実運用に合わせて API を差し替えるだけで利用できます。

## 主な機能

- **統合レイアウト**: サイドナビゲーション、トップバー、パンくず、レスポンシブ対応済みのアプリケーションシェル。
- **モジュール構成**: ダッシュボード、販売（受注・見積）、顧客、在庫、分析、設定を独立したモジュールとして整理。
- **状態管理**: Pinia を利用し、機能ごとにストアを分割。API レスポンスのキャッシュやローディング状態も管理。
- **サービス層**: `src/services` に API 呼び出しを集約。`VITE_API_BASE_URL` が未設定の場合は `src/data` のデモデータを自動で使用。
- **型定義**: `src/types` にドメインごとの型をまとめ、保守しやすい構造に。
- **スタイリング**: Vuetify テーマのカスタマイズ、共通ユーティリティクラス、SASS 変数上書きを設定済み。
- **検索体験**: グローバル検索ページでカテゴリ別結果をタブ切り替え表示。

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバの起動
npm run dev

# 型チェック
npm run type-check

# ビルド
npm run build
```

> `pinia` などの新規依存関係を追加しているため、初回は `npm install` を必ず実行してください。

## ディレクトリ構成

```
src/
├─ components/         共通 UI コンポーネント
│   ├─ common/         パンくずなど汎用部品
│   └─ navigation/     ナビゲーション関連
├─ data/               API 未接続時のデモデータ
├─ layouts/            画面全体のレイアウト
├─ modules/            業務ドメインごとの画面
│   ├─ analytics/
│   ├─ customers/
│   ├─ dashboard/
│   ├─ inventory/
│   ├─ sales/
│   ├─ search/
│   ├─ settings/
│   └─ system/
├─ plugins/            Vuetify / Router / Pinia 初期化
├─ router/             ルーティング定義
├─ services/           API クライアントとサービス層
├─ stores/             Pinia ストア
├─ styles/             SASS 設定と共通スタイル
└─ types/              ドメイン型定義
```

## API 連携

- `.env` 等で `VITE_API_BASE_URL` を定義すると、サービス層はそのエンドポイントを利用して `fetch` します。
- 値が未設定の場合は `src/data` のデモデータで UI が動作します。外部モックサーバを用意したら環境変数を設定するだけで切り替え可能です。
- 各サービスファイル (`src/services/*.ts`) 内で API パスを一元管理しているため、実際の API スキーマに合わせて調整してください。
- `VITE_USE_MSW=true` を設定すると、MSW のハンドラが起動し HTTP 経路をモックできます（Playwright 実行時は自動的に有効化されます）。

## テーマとスタイリング

- `src/styles/settings.scss` で Vuetify の SASS 変数を上書きし、ボタンやフィールドの角丸・余白を統一しています。
- `src/styles/main.scss` では共通ユーティリティクラスやベースカラーを定義しています。
- `src/plugins/vuetify.ts` でライト／ダークテーマのカラーパレットとコンポーネント既定値を設定しています。

## テスト・Lint

```bash
# ESLint (自動修正付き)
npm run lint

# 型チェック
npm run type-check

# 単体/結合テスト（Vitest）
npm run test
# ウォッチ
npm run test:watch
# UI ランナー
npm run test:ui

# E2E テスト（Playwright）
npm run test:e2e
# ヘッドあり
npm run test:e2e:headed
# レポートを開く
npm run test:e2e:report
```

## 今後の拡張ポイント

- サービス層に `POST/PUT` 更新処理とエラーハンドリングの実装
- 認証フローとアクセストークン管理の追加
- E2E テスト（Playwright / Cypress 等）の導入
- 主要画面のユニットテスト拡充

---

このテンプレートをベースに API 実装やドメインロジックを接続することで、業務用アプリケーションをスピード感を持って構築できます。必要に応じてモジュールやストアを追加し、組織固有の要件に合わせてカスタマイズしてください。

## ドキュメント
- [アーキテクチャ方針](docs/architecture.md)
- [テスト方針](docs/testing.md)
- [ハンズオンガイド](docs/hands-on.md)
