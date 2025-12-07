import { defineStore } from 'pinia'
import { ref } from 'vue'
import { searchGlobal } from '@/services/searchService'
import type { SearchResultItem } from '@/types/search'

export const useSearchStore = defineStore('search', () => {
  const keyword = ref('')
  const results = ref<SearchResultItem[]>([])
  const isLoading = ref(false)

  const search = async (query: string) => {
    keyword.value = query
    if (!query) {
      results.value = []
      return
    }

    isLoading.value = true
    try {
      results.value = await searchGlobal(query)
    } finally {
      isLoading.value = false
    }
  }

  const reset = () => {
    keyword.value = ''
    results.value = []
  }

  return {
    keyword,
    results,
    isLoading,
    search,
    reset,
  }
})

