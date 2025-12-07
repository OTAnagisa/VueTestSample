<template>
  <div class="inventory-products">
    <v-row class="mb-6" dense>
      <v-col
        v-for="card in summaryCards"
        :key="card.title"
        cols="12"
        md="4"
      >
        <v-skeleton-loader
          v-if="isLoadingProducts"
          type="card"
        />
        <v-card
          v-else
          elevation="0"
          border
        >
          <v-card-text>
            <div class="d-flex align-center justify-space-between">
              <span class="text-caption text-medium-emphasis">{{ card.title }}</span>
              <v-icon :icon="card.icon" :color="card.color" />
            </div>
            <div class="text-h4 font-weight-bold mt-2">{{ card.value }}</div>
            <div
              v-if="card.note"
              class="text-caption"
              :class="card.noteColor"
            >
              {{ card.note }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card elevation="0" border>
      <v-skeleton-loader
        v-if="isLoadingProducts"
        type="table"
      />
      <v-data-table
        v-else
        :headers="headers"
        :items="products"
        item-key="sku"
        show-expand
      >
        <template #item.stockStatus="{ item }">
          <v-chip
            :color="statusColor(item.stockStatus)"
            size="small"
            label
          >
            {{ item.stockStatus }}
          </v-chip>
        </template>
        <template #item.stockLevel="{ item }">
          {{ item.stockLevel }} / {{ item.reorderPoint }}
        </template>
        <template #expanded-row="{ item, columns }">
          <tr>
            <td :colspan="columns.length">
              <v-container fluid>
                <v-row>
                  <v-col cols="12" md="6">
                    <h3 class="text-subtitle-1 font-weight-medium mb-2">
                      補充スケジュール
                    </h3>
                    <v-timeline density="compact">
                      <v-timeline-item
                        v-for="schedule in item.restockSchedule"
                        :key="schedule.date"
                        dot-color="primary"
                        size="small"
                      >
                        <div class="text-body-2 font-weight-medium">
                          {{ formatDate(schedule.date) }}
                        </div>
                        <div class="text-caption text-medium-emphasis">
                          {{ schedule.quantity }} 個 / {{ schedule.supplier }}
                        </div>
                      </v-timeline-item>
                    </v-timeline>
                  </v-col>
                  <v-col cols="12" md="6">
                    <h3 class="text-subtitle-1 font-weight-medium mb-2">
                      需要予測（週間）
                    </h3>
                    <v-sparkline
                      :labels="item.forecast.labels"
                      :model-value="item.forecast.values"
                      color="primary"
                      line-width="2"
                      padding="16"
                      label-size="10"
                    />
                  </v-col>
                </v-row>
              </v-container>
            </td>
          </tr>
        </template>
        <template #no-data>
          <v-alert type="info" variant="tonal">
            在庫データがありません。API設定を確認してください。
          </v-alert>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useInventoryStore } from '@/stores/inventoryStore'
import type { InventoryStatus } from '@/types/inventory'

const headers = [
  { title: 'SKU', key: 'sku', sortable: true },
  { title: '商品名', key: 'name', sortable: true },
  { title: 'カテゴリ', key: 'category', sortable: true },
  { title: '在庫状態', key: 'stockStatus', sortable: true },
  { title: '在庫量 / 発注点', key: 'stockLevel', sortable: true },
  { title: 'リードタイム（日）', key: 'leadTime', sortable: true },
]

const inventoryStore = useInventoryStore()
const {
  products,
  isLoadingProducts,
  productStatusSummary,
  totalInventoryValue,
} = storeToRefs(inventoryStore)

onMounted(() => {
  inventoryStore.loadProducts()
})

const summaryCards = computed(() => [
  {
    title: '総在庫量',
    value: `${totalInventoryValue.value} ユニット`,
    icon: 'mdi-package-variant',
    color: 'primary',
    note: `安定: ${productStatusSummary.value['安定']}`,
    noteColor: 'text-success',
  },
  {
    title: '欠品リスク商品',
    value: `${productStatusSummary.value['欠品']} SKU`,
    icon: 'mdi-alert',
    color: 'error',
    note: '補充計画を確認してください',
    noteColor: 'text-error',
  },
  {
    title: '警告中の商品',
    value: `${productStatusSummary.value['警告']} SKU`,
    icon: 'mdi-trending-up',
    color: 'warning',
    note: '需要予測との乖離をチェック',
    noteColor: 'text-warning',
  },
])

const statusColor = (status: InventoryStatus) => {
  const mapping: Record<InventoryStatus, string> = {
    安定: 'success',
    警告: 'warning',
    欠品: 'error',
  }
  return mapping[status] ?? 'grey'
}

const formatDate = (value: string) => {
  return new Intl.DateTimeFormat('ja-JP', {
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(value))
}
</script>

