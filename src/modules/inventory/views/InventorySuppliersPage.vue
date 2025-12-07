<template>
  <div class="inventory-suppliers">
    <v-card
      elevation="0"
      border
      class="mb-6"
    >
      <v-card-text>
        <div class="d-flex flex-wrap align-center gap-4">
          <v-select
            v-model="filters.region"
            :items="regionOptions"
            label="地域"
            hide-details
            variant="outlined"
            class="inventory-suppliers__filter"
            @update:model-value="applyFilters"
          />
          <v-select
            v-model="filters.rating"
            :items="ratingOptions"
            label="評価"
            hide-details
            variant="outlined"
            class="inventory-suppliers__filter"
            @update:model-value="applyFilters"
          />
          <v-btn
            color="primary"
            prepend-icon="mdi-domain-plus"
          >
            仕入先を追加
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <v-skeleton-loader
      v-if="isLoadingSuppliers"
      type="card"
      class="mb-6"
    />

    <v-row v-else>
      <v-col
        v-for="supplier in filteredSuppliers"
        :key="supplier.id"
        cols="12"
        md="6"
        xl="4"
      >
        <v-card elevation="0" border>
          <v-card-title class="d-flex justify-space-between align-center">
            {{ supplier.name }}
            <v-rating
              :model-value="supplier.rating"
              readonly
              color="amber"
              size="small"
            />
          </v-card-title>
          <v-card-subtitle>
            {{ supplier.category }} ／ {{ supplier.region }}
          </v-card-subtitle>
          <v-divider />
          <v-card-text>
            <div class="text-body-2 mb-3">
              主な取り扱い: {{ supplier.skus.join(', ') }}
            </div>
            <div class="text-caption text-medium-emphasis">
              平均リードタイム: {{ supplier.leadTime }} 日
            </div>
            <div class="text-caption text-medium-emphasis">
              直近の納期遵守率: {{ supplier.onTimeRate }}%
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn
              variant="text"
              size="small"
              prepend-icon="mdi-phone"
            >
              連絡する
            </v-btn>
            <v-btn
              variant="text"
              size="small"
              prepend-icon="mdi-file-chart"
            >
              パフォーマンスレポート
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useInventoryStore } from '@/stores/inventoryStore'
import type { Supplier } from '@/types/inventory'

const regionOptions = ['すべて', '東日本', '西日本', '海外']
const ratingOptions = ['すべて', '4以上', '3以上']

const filters = reactive({
  region: regionOptions[0],
  rating: ratingOptions[0],
})

const inventoryStore = useInventoryStore()
const { suppliers, isLoadingSuppliers } = storeToRefs(inventoryStore)

onMounted(() => {
  inventoryStore.loadSuppliers()
})

const filteredSuppliers = computed(() => {
  return suppliers.value.filter(supplier => {
    const matchRegion = filters.region === 'すべて' || supplier.region === filters.region
    const matchRating =
      filters.rating === 'すべて' ||
      (filters.rating === '4以上' && supplier.rating >= 4) ||
      (filters.rating === '3以上' && supplier.rating >= 3)

    return matchRegion && matchRating
  })
})

const applyFilters = () => {
  filteredSuppliers.value
}
</script>

<style scoped>
.inventory-suppliers__filter {
  min-width: 180px;
}
</style>

