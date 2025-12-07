import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSearchStore } from '@/stores/searchStore'
import * as searchService from '@/services/searchService'
import type { SearchResultItem } from '@/types/search'

describe('searchStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('search', () => {
    it('searches successfully with query', async () => {
      const store = useSearchStore()
      const mockResults: SearchResultItem[] = [
        {
          id: '1',
          title: '結果1',
          description: '説明1',
          category: 'sales',
          to: { name: 'sales-orders' },
          meta: '2024-01-01',
        },
      ]

      vi.spyOn(searchService, 'searchGlobal').mockResolvedValue(mockResults)

      await store.search('test query')

      expect(store.keyword).toBe('test query')
      expect(store.results).toEqual(mockResults)
      expect(store.isLoading).toBe(false)
      expect(searchService.searchGlobal).toHaveBeenCalledWith('test query')
    })

    it('clears results when query is empty', async () => {
      const store = useSearchStore()
      store.results = [
        {
          id: '1',
          title: '結果1',
          description: '説明1',
          category: 'sales',
          to: { name: 'sales-orders' },
          meta: '2024-01-01',
        },
      ]

      await store.search('')

      expect(store.keyword).toBe('')
      expect(store.results).toEqual([])
      expect(store.isLoading).toBe(false)
      expect(searchService.searchGlobal).not.toHaveBeenCalled()
    })

    it('sets loading state correctly', async () => {
      const store = useSearchStore()
      let resolvePromise: (value: SearchResultItem[]) => void
      const promise = new Promise<SearchResultItem[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(searchService, 'searchGlobal').mockReturnValue(promise)

      const searchPromise = store.search('test')
      expect(store.isLoading).toBe(true)

      resolvePromise!([])
      await searchPromise

      expect(store.isLoading).toBe(false)
    })

    it('handles errors gracefully', async () => {
      const store = useSearchStore()
      const error = new Error('Network error')

      vi.spyOn(searchService, 'searchGlobal').mockRejectedValue(error)

      await expect(store.search('test')).rejects.toThrow('Network error')
      expect(store.isLoading).toBe(false)
    })

    it('updates keyword before searching', async () => {
      const store = useSearchStore()
      const mockResults: SearchResultItem[] = []

      vi.spyOn(searchService, 'searchGlobal').mockResolvedValue(mockResults)

      const searchPromise = store.search('new query')
      expect(store.keyword).toBe('new query')

      await searchPromise
      expect(store.keyword).toBe('new query')
    })
  })

  describe('reset', () => {
    it('resets keyword and results', () => {
      const store = useSearchStore()
      store.keyword = 'test query'
      store.results = [
        {
          id: '1',
          title: '結果1',
          description: '説明1',
          category: 'sales',
          to: { name: 'sales-orders' },
          meta: '2024-01-01',
        },
      ]

      store.reset()

      expect(store.keyword).toBe('')
      expect(store.results).toEqual([])
    })
  })
})



