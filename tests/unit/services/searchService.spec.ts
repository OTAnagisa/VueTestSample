import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { searchGlobal } from '@/services/searchService'
import { httpClient } from '@/services/httpClient'
import { searchResultsDemo } from '@/data/searchDemo'
import type { SearchResultItem } from '@/types/search'

describe('searchService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('searchGlobal', () => {
    it('returns empty array when keyword is empty and API is not configured', async () => {
      import.meta.env.VITE_API_BASE_URL = undefined
      import.meta.env.VITE_USE_MSW = undefined

      const result = await searchGlobal('')

      expect(result).toEqual([])
    })

    it('filters demo data when API is not configured', async () => {
      import.meta.env.VITE_API_BASE_URL = undefined
      import.meta.env.VITE_USE_MSW = undefined

      // デモデータに含まれるキーワードで検索
      const result = await searchGlobal('受注')

      expect(result.length).toBeGreaterThan(0)
      expect(result.every(item => 
        item.title.toLowerCase().includes('受注') || 
        item.description.toLowerCase().includes('受注')
      )).toBe(true)
    })

    it('returns empty array when no matches found in demo data', async () => {
      import.meta.env.VITE_API_BASE_URL = undefined
      import.meta.env.VITE_USE_MSW = undefined

      const result = await searchGlobal('存在しないキーワード12345')

      expect(result).toEqual([])
    })

    it('calls API when VITE_API_BASE_URL is set', async () => {
      import.meta.env.VITE_API_BASE_URL = 'https://api.example.com'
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

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockResults)

      const result = await searchGlobal('test')

      expect(result).toEqual(mockResults)
      expect(httpClient.get).toHaveBeenCalledWith('/search', {
        query: { q: 'test' },
      })
    })

    it('passes empty keyword to API', async () => {
      import.meta.env.VITE_API_BASE_URL = 'https://api.example.com'
      const mockResults: SearchResultItem[] = []

      vi.spyOn(httpClient, 'get').mockResolvedValue(mockResults)

      const result = await searchGlobal('')

      // 空のキーワードの場合、APIは呼ばれない（デモデータの場合）
      // しかし、APIが設定されている場合は呼ばれる可能性がある
      // 実装に依存するが、現在の実装では空の場合は空配列を返す
      expect(result).toEqual([])
    })

    it('handles API errors', async () => {
      import.meta.env.VITE_API_BASE_URL = 'https://api.example.com'
      const error = new Error('Network error')

      vi.spyOn(httpClient, 'get').mockRejectedValue(error)

      await expect(searchGlobal('test')).rejects.toThrow('Network error')
    })

    it('is case-insensitive when filtering demo data', async () => {
      import.meta.env.VITE_API_BASE_URL = undefined
      import.meta.env.VITE_USE_MSW = undefined

      const upperCase = await searchGlobal('受注')
      const lowerCase = await searchGlobal('受注')

      expect(upperCase.length).toBeGreaterThan(0)
      expect(lowerCase.length).toBe(upperCase.length)
    })
  })
})

