# ViewsテストでのAPIモック方法

Viewsのテストでは、APIのモック方法として主に2つのアプローチがあります。

## 1. ストアのアクションを直接モックする方法（現在の実装）

### 概要
ストアのアクションメソッドを直接モックし、ストアの状態を直接設定する方法です。

### メリット
- シンプルで理解しやすい
- テストが高速
- コンポーネントの表示ロジックに集中できる

### デメリット
- ストアとサービスの統合をテストしていない
- 実際のデータフローをテストしていない

### 実装例

```typescript
import { describe, it, expect, vi } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import CustomerListPage from '@/modules/customers/views/CustomerListPage.vue'
import { useCustomersStore } from '@/stores/customersStore'
import { renderWithPlugins } from '@/test/renderWithPlugins'

describe('CustomerListPage', () => {
  it('displays customers data', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    // ストアのアクションをモック
    const store = useCustomersStore()
    store.loadCustomers = vi.fn()  // アクションをモック
    
    // ストアの状態を直接設定
    store.customers = [
      {
        id: '1',
        name: 'A社',
        industry: 'IT・通信',
        lifecycleStage: '契約中',
        accountOwner: '田中',
        annualRevenue: 1000000,
        lastActivity: '2024-01-01',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
    ]
    await nextTick()

    expect(getByText('A社')).toBeInTheDocument()
  })
})
```

## 2. サービス層をモックする方法（推奨）

### 概要
サービス層の関数をモックし、ストアのアクションは実際に実行される方法です。

### メリット
- ストアとサービスの統合をテストできる
- 実際のデータフローに近いテストができる
- より統合的なテストになる

### デメリット
- 少し複雑になる
- ストアの実装に依存する

### 実装例

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createTestingPinia } from '@pinia/testing'
import { nextTick, waitFor } from 'vue'
import CustomerListPage from '@/modules/customers/views/CustomerListPage.vue'
import { useCustomersStore } from '@/stores/customersStore'
import * as customersService from '@/services/customersService'
import { renderWithPlugins } from '@/test/renderWithPlugins'
import type { CustomerSummary } from '@/types/customers'

describe('CustomerListPage - Service Mocking', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('loads and displays customers from service', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    // サービス層をモック
    const mockCustomers: CustomerSummary[] = [
      {
        id: '1',
        name: 'A社',
        industry: 'IT・通信',
        lifecycleStage: '契約中',
        accountOwner: '田中',
        annualRevenue: 1000000,
        lastActivity: '2024-01-01',
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
      },
    ]
    
    vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue(mockCustomers)
    
    const store = useCustomersStore()
    
    // ストアのアクションを実際に実行（サービスがモックされる）
    await store.loadCustomers()
    await nextTick()
    
    // コンポーネントがストアのデータを表示することを確認
    expect(getByText('A社')).toBeInTheDocument()
    expect(customersService.fetchCustomers).toHaveBeenCalledOnce()
  })

  it('handles service errors gracefully', async () => {
    const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
    const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
    
    // サービスエラーをモック
    const error = new Error('Network error')
    vi.spyOn(customersService, 'fetchCustomers').mockRejectedValue(error)
    
    const store = useCustomersStore()
    
    // エラーが発生してもストアの状態が適切に更新されることを確認
    await expect(store.loadCustomers()).rejects.toThrow('Network error')
    expect(store.isLoadingCustomers).toBe(false)
  })
})
```

## 3. 両方のアプローチを使い分ける

### 使い分けの指針

#### ストアアクションをモックする場合
- コンポーネントの表示ロジックのみをテストしたい
- 高速なテストが必要
- ストアの実装が複雑で、モックした方が簡単

#### サービス層をモックする場合
- ストアとサービスの統合をテストしたい
- 実際のデータフローをテストしたい
- より統合的なテストが必要

### 実装例（両方のアプローチ）

```typescript
describe('CustomerListPage', () => {
  describe('Component Display Logic', () => {
    // ストアアクションをモック - 表示ロジックのテスト
    it('displays customers data', async () => {
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
      const store = useCustomersStore()
      store.loadCustomers = vi.fn()
      store.customers = [/* ... */]
      await nextTick()
      expect(getByText('A社')).toBeInTheDocument()
    })
  })

  describe('Store Integration', () => {
    // サービス層をモック - 統合テスト
    it('loads customers from service', async () => {
      const pinia = createTestingPinia({ createSpy: () => vi.fn(), stubActions: false })
      const { getByText } = renderWithPlugins(CustomerListPage, { pinia })
      
      const mockCustomers: CustomerSummary[] = [/* ... */]
      vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue(mockCustomers)
      
      const store = useCustomersStore()
      await store.loadCustomers()
      await nextTick()
      
      expect(getByText('A社')).toBeInTheDocument()
      expect(customersService.fetchCustomers).toHaveBeenCalledOnce()
    })
  })
})
```

## 4. HTTPクライアントを直接モックする方法（低レベル）

### 概要
`httpClient`を直接モックする方法です。通常はサービス層をモックする方が推奨されます。

### 実装例

```typescript
import { httpClient } from '@/services/httpClient'

describe('CustomerListPage - HTTP Client Mocking', () => {
  it('loads customers via HTTP client', async () => {
    const mockCustomers: CustomerSummary[] = [/* ... */]
    
    vi.spyOn(httpClient, 'get').mockResolvedValue(mockCustomers)
    
    const store = useCustomersStore()
    await store.loadCustomers()
    
    expect(httpClient.get).toHaveBeenCalledWith('/customers')
    expect(store.customers).toEqual(mockCustomers)
  })
})
```

## まとめ

- **コンポーネントの表示テスト**: ストアアクションをモック
- **統合テスト**: サービス層をモック
- **低レベルテスト**: HTTPクライアントをモック（通常は不要）

テストの目的に応じて、適切なアプローチを選択してください。



