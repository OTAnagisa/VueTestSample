<template>
  <div class="search-result-list">
    <div class="d-flex align-center justify-space-between mb-2">
      <h2 class="text-subtitle-1 font-weight-medium mb-0">
        {{ title }}
      </h2>
      <span class="text-caption text-medium-emphasis">
        {{ items.length }} 件
      </span>
    </div>

    <v-card
      v-if="items.length > 0"
      elevation="0"
      border
    >
      <v-list>
        <v-list-item
          v-for="item in items"
          :key="item.id"
          :title="item.title"
          :subtitle="item.description"
          :to="item.to"
        >
          <template #append>
            <span class="text-caption text-medium-emphasis">
              {{ item.meta }}
            </span>
          </template>
        </v-list-item>
      </v-list>
    </v-card>

    <v-alert
      v-else
      type="info"
      variant="tonal"
    >
      該当するデータがありませんでした。条件を変更して再検索してください。
    </v-alert>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

type SearchResultItem = {
  id: string
  title: string
  description: string
  to: unknown
  meta: string
}

defineProps({
  title: {
    type: String,
    required: true,
  },
  items: {
    type: Array as PropType<SearchResultItem[]>,
    default: () => [],
  },
})
</script>

