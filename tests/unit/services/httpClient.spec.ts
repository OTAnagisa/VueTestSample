/**
 * httpClientのテスト
 * 
 * テスト内容:
 * - HTTPリクエストの送信（GET, POST, PUT, PATCH, DELETE）
 * - クエリパラメータの構築
 * - ベースURLの処理
 * - エラーハンドリング（HTTPステータスコード、エラーメッセージ）
 * - カスタムヘッダーの送信
 * - JSONボディの送信
 * - 204 No Contentレスポンスの処理
 * 
 * モック方法:
 * - global.fetchをvi.fn()でモック
 * - Responseオブジェクトをモックして返す
 * - 環境変数をvi.stubEnvで設定
 * - 実際のHTTPリクエストは行われない
 * 
 * このテストの目的:
 * - HTTPクライアントの基本的な機能をテスト
 * - エラーハンドリングが適切に動作することを確認
 * - 様々なHTTPメソッドが正しく動作することを確認
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { httpRequest, httpClient } from '@/services/httpClient'

describe('httpClient', () => {
  // 元のfetch関数を保存（テスト後に復元するため）
  const originalFetch = globalThis.fetch

  // 各テストの前にモックをクリアし、環境変数をリセット
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  // 各テストの後にfetchを復元し、環境変数をリセット
  afterEach(() => {
    globalThis.fetch = originalFetch
    vi.unstubAllEnvs()
  })

  describe('httpRequest - HTTPリクエストの基本機能', () => {
    it('クエリパラメータを構築し、JSONレスポンスをパースする', async () => {
      // fetchをモック: 成功レスポンスを返す
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true, url: '/test/path?a=1&b=x&c=true' }), {
          status: 200,
        }),
      )

      // HTTPリクエストを送信（クエリパラメータを含む）
      const res = await httpRequest<{ ok: boolean; url: string }>('/test/path', {
        query: { a: 1, b: 'x', c: true, d: null, e: undefined },
      })

      // アサーション: レスポンスが正しくパースされることを確認
      expect(res.ok).toBe(true)
      // fetchが正しいURLとメソッドで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test/path?a=1&b=x&c=true', // nullとundefinedは除外される
        expect.objectContaining({
          method: 'GET',
        }),
      )
    })

    it('環境変数からベースURLを取得して使用する', async () => {
      // 環境変数を設定
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      // fetchをモック
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: 'test' }), { status: 200 }),
      )

      // HTTPリクエストを送信
      await httpRequest('/test/path')

      // ベースURLが正しく適用されることを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        'https://api.example.com/test/path',
        expect.any(Object),
      )
    })

    it('パスがスラッシュで始まらない場合、ベースURLと正しく結合する', async () => {
      // 環境変数を設定
      vi.stubEnv('VITE_API_BASE_URL', 'https://api.example.com')
      // fetchをモック
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: 'test' }), { status: 200 }),
      )

      // パスがスラッシュで始まらない場合
      await httpRequest('test/path')

      // ベースURLと正しく結合されることを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        'https://api.example.com/test/path',
        expect.any(Object),
      )
    })

    it('204 No Contentレスポンスを適切に処理する', async () => {
      // fetchをモック: 204レスポンスを返す
      globalThis.fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))

      // DELETEリクエストを送信（204が返される可能性が高い）
      const result = await httpRequest('/test/path', { method: 'DELETE' })

      // 204レスポンスの場合、undefinedが返されることを確認
      expect(result).toBeUndefined()
    })

    it('2xx以外のステータスコードの場合、エラーをthrowする', async () => {
      // fetchをモック: 400エラーレスポンスを返す
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response('Bad Request', { status: 400, statusText: 'Bad Request' }),
      )

      // エラーがthrowされることを確認
      await expect(() => httpRequest('/err')).rejects.toThrow(
        '[HTTP] 400 Bad Request - Bad Request',
      )
    })

    it('エラーレスポンスにテキストが含まれる場合、エラーメッセージに含める', async () => {
      // fetchをモック: 500エラーレスポンスを返す（エラーメッセージを含む）
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response('Error message', { status: 500, statusText: 'Server Error' }),
      )

      // エラーメッセージにレスポンステキストが含まれることを確認
      await expect(() => httpRequest('/err')).rejects.toThrow(
        '[HTTP] 500 Server Error - Error message',
      )
    })

    it('エラーレスポンスにテキストが含まれない場合、ステータステキストを使用する', async () => {
      // fetchをモック: 500エラーレスポンスを返す（テキストなし）
      // Response(null, ...)の場合、response.text()は空文字列を返す
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(null, { status: 500, statusText: 'Server Error' }),
      )

      // エラーメッセージにステータステキストが使用されることを確認
      // 実際の実装では、response.text()が空文字列を返す場合、エラーメッセージは "[HTTP] 500 Server Error - " となる
      await expect(() => httpRequest('/err')).rejects.toThrow(
        '[HTTP] 500 Server Error',
      )
    })

    it('POSTリクエストでJSONボディを送信する', async () => {
      // fetchをモック: 201レスポンスを返す
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ id: '1' }), { status: 201 }),
      )

      // リクエストボディを準備
      const body = { name: 'Test', value: 123 }
      // POSTリクエストを送信
      await httpRequest('/test', {
        method: 'POST',
        body,
      })

      // fetchが正しいメソッド、ボディ、ヘッダーで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(body), // ボディがJSON文字列に変換される
          headers: expect.objectContaining({
            'Content-Type': 'application/json', // Content-Typeヘッダーが設定される
          }),
        }),
      )
    })

    it('カスタムヘッダーを送信する', async () => {
      // fetchをモック: 200レスポンスを返す
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: 'test' }), { status: 200 }),
      )

      // カスタムヘッダーを含むリクエストを送信
      await httpRequest('/test', {
        headers: {
          'Authorization': 'Bearer token123',
          'X-Custom-Header': 'custom-value',
        },
      })

      // カスタムヘッダーが正しく送信されることを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          headers: expect.objectContaining({
            'Content-Type': 'application/json', // デフォルトヘッダー
            'Authorization': 'Bearer token123', // カスタムヘッダー
            'X-Custom-Header': 'custom-value', // カスタムヘッダー
          }),
        }),
      )
    })
  })

  describe('httpClient methods - HTTPメソッドのショートハンド', () => {
    // 各テストの前にfetchをモック
    beforeEach(() => {
      globalThis.fetch = vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: 'test' }), { status: 200 }),
      )
    })

    it('GETメソッドを実行する', async () => {
      // GETリクエストを送信
      await httpClient.get('/test')

      // 正しいメソッドで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'GET',
        }),
      )
    })

    it('POSTメソッドを実行する', async () => {
      // リクエストボディを準備
      const body = { name: 'Test' }
      // POSTリクエストを送信
      await httpClient.post('/test', body)

      // 正しいメソッドとボディで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(body),
        }),
      )
    })

    it('PUTメソッドを実行する', async () => {
      // リクエストボディを準備
      const body = { name: 'Test' }
      // PUTリクエストを送信
      await httpClient.put('/test', body)

      // 正しいメソッドとボディで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'PUT',
          body: JSON.stringify(body),
        }),
      )
    })

    it('PATCHメソッドを実行する', async () => {
      // リクエストボディを準備
      const body = { name: 'Test' }
      // PATCHリクエストを送信
      await httpClient.patch('/test', body)

      // 正しいメソッドとボディで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify(body),
        }),
      )
    })

    it('DELETEメソッドを実行する', async () => {
      // DELETEリクエストを送信
      await httpClient.delete('/test')

      // 正しいメソッドで呼ばれたことを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test',
        expect.objectContaining({
          method: 'DELETE',
        }),
      )
    })

    it('GETメソッドでクエリパラメータを送信する', async () => {
      // クエリパラメータを含むGETリクエストを送信
      await httpClient.get('/test', {
        query: { page: 1, limit: 10 },
      })

      // クエリパラメータが正しくURLに追加されることを確認
      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/test?page=1&limit=10',
        expect.objectContaining({
          method: 'GET',
        }),
      )
    })
  })
})
