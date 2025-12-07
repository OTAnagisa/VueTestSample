/**
 * コンポーネントをVue Router、Pinia、Vuetifyと一緒にレンダリングするヘルパー関数
 * 
 * この関数は、テスト環境でコンポーネントをレンダリングする際に必要なプラグインを設定します。
 * - Vuetify: UIコンポーネントライブラリ（実際のVuetify設定を使用）
 * - Pinia: 状態管理ライブラリ（TestingPiniaを使用）
 * - Vue Router: ルーティングライブラリ（メモリ履歴を使用）
 * 
 * 使用方法:
 * ```typescript
 * const { getByText } = renderWithPlugins(MyComponent, {
 *   pinia: createTestingPinia(),
 *   routes: [{ path: '/', name: 'home', component: MyComponent }],
 * })
 * ```
 */

import type { Component } from 'vue'
import { render, type RenderOptions } from '@testing-library/vue'
import { createTestingPinia, type TestingPinia } from '@pinia/testing'
import { createRouter, createMemoryHistory, type Router, type RouteRecordRaw } from 'vue-router'
import { vi } from 'vitest'
import vuetify from '@/plugins/vuetify'

type ExtendedRenderOptions = RenderOptions & {
  routes?: RouteRecordRaw[]
  pinia?: TestingPinia
  router?: Router
}

export function renderWithPlugins(component: Component, options: ExtendedRenderOptions = {}) {
  // TestingPiniaインスタンスを作成（ストアのアクションをスタブしない設定）
  // createSpy: vi.fn() - スパイ関数を作成する関数
  const pinia = options.pinia ?? createTestingPinia({ createSpy: vi.fn })

  // Vue Routerインスタンスを作成（メモリ履歴を使用）
  // メモリ履歴を使用することで、ブラウザの履歴に影響を与えずにテストできる
  const router =
    options.router ??
    createRouter({
      history: createMemoryHistory(),
      routes: options.routes ?? [{ path: '/', component: { template: '<div />' } }],
    })

  // コンポーネントをレンダリング（プラグインを含む）
  // global.plugins: Vueアプリケーションにプラグインを登録
  return render(component, {
    ...options,
    global: {
      plugins: [
        vuetify, // 実際のVuetify設定を使用
        pinia, // TestingPinia
        router, // Vue Router
        ...(options.global?.plugins ?? []),
      ],
      ...options.global,
    },
  })
}

