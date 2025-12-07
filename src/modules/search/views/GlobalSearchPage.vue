<template>
  <section class="global-search">
    <header class="mb-6">
      <h1 class="text-h5 font-weight-bold mb-1">グローバル検索</h1>
      <p class="text-body-2 text-medium-emphasis">
        受注・顧客・在庫・レポートなど、全てのデータを横断的に検索できます。
      </p>
    </header>

    <v-text-field
      v-model="keyword"
      prepend-inner-icon="mdi-magnify"
      label="検索キーワード"
      placeholder="例: 顧客名、受注番号、担当者など"
      variant="outlined"
      density="comfortable"
      hide-details
      class="mb-6"
      :loading="isLoading"
      @keyup.enter="performSearch"
    />

    <v-tabs
      v-model="activeTab"
      class="mb-4"
    >
      <v-tab
        v-for="tab in tabs"
        :key="tab.value"
        :value="tab.value"
      >
        {{ tab.label }}
      </v-tab>
    </v-tabs>

    <v-window v-model="activeTab">
      <v-window-item value="all">
        <SearchResultList
          title="全体検索結果"
          :items="groupedResults.all"
        />
      </v-window-item>
      <v-window-item value="orders">
        <SearchResultList
          title="受注"
          :items="groupedResults.orders"
        />
      </v-window-item>
      <v-window-item value="customers">
        <SearchResultList
          title="顧客"
          :items="groupedResults.customers"
        />
      </v-window-item>
      <v-window-item value="products">
        <SearchResultList
          title="商品"
          :items="groupedResults.products"
        />
      </v-window-item>
    </v-window>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SearchResultList from '@/modules/search/views/components/SearchResultList.vue'
import { useSearchStore } from '@/stores/searchStore'
import { storeToRefs } from 'pinia'

const router = useRouter()
const route = useRoute()
const searchStore = useSearchStore()

const { results, isLoading } = storeToRefs(searchStore)

const keyword = ref(searchStore.keyword)
const activeTab = ref('all')

const tabs = [
  { value: 'all', label: '全て' },
  { value: 'orders', label: '受注' },
  { value: 'customers', label: '顧客' },
  { value: 'products', label: '商品' },
]

const groupedResults = computed(() => ({
  all: results.value,
  orders: results.value.filter(item => item.category === 'orders'),
  customers: results.value.filter(item => item.category === 'customers'),
  products: results.value.filter(item => item.category === 'products'),
}))

const performSearch = () => {
  router.replace({ name: 'search', query: { q: keyword.value } })
  searchStore.search(keyword.value)
}

watch(
  () => route.query.q,
  (value) => {
    keyword.value = typeof value === 'string' ? value : ''
    if (keyword.value) {
      searchStore.search(keyword.value)
    } else {
      searchStore.reset()
    }
  },
  { immediate: true },
)
</script>

