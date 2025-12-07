import { httpClient } from './httpClient'
import { searchResultsDemo } from '@/data/searchDemo'
import type { SearchResultItem } from '@/types/search'

const shouldUseDemo = () =>
  import.meta.env.VITE_USE_MSW !== 'true' && !import.meta.env.VITE_API_BASE_URL

export async function searchGlobal(keyword: string): Promise<SearchResultItem[]> {
  if (shouldUseDemo()) {
    if (!keyword) {
      return Promise.resolve([])
    }

    const lower = keyword.toLowerCase()
    return Promise.resolve(
      searchResultsDemo.filter(result =>
        `${result.title} ${result.description}`.toLowerCase().includes(lower),
      ),
    )
  }

  return httpClient.get<SearchResultItem[]>('/search', {
    query: { q: keyword },
  })
}

