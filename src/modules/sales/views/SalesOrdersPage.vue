<template>
  <div class="sales-orders">
    <v-card
      class="mb-6"
      elevation="0"
      border
    >
      <v-card-text class="d-flex flex-wrap gap-4 align-center">
        <v-text-field
          v-model="filters.keyword"
          label="キーワード検索"
          prepend-inner-icon="mdi-magnify"
          hide-details
          variant="outlined"
          density="comfortable"
          class="sales-orders__filter-input"
          @keyup.enter="applyFilters"
        />

        <v-select
          v-model="filters.status"
          label="ステータス"
          :items="statusOptions"
          hide-details
          variant="outlined"
          class="sales-orders__filter-input"
          @update:model-value="applyFilters"
        />

        <v-select
          v-model="filters.salesRep"
          label="担当者"
          :items="salesRepOptions"
          hide-details
          variant="outlined"
          class="sales-orders__filter-input"
          @update:model-value="applyFilters"
        />

        <v-spacer />

        <v-btn
          icon="mdi-refresh"
          variant="tonal"
          :loading="isLoadingOrders"
          @click="refresh"
        />
        <v-btn
          color="primary"
          prepend-icon="mdi-plus"
        >
          受注を作成
        </v-btn>
      </v-card-text>
    </v-card>

    <v-skeleton-loader
      v-if="isLoadingOrders"
      type="table"
    />
    <v-data-table
      v-else
      :headers="headers"
      :items="filteredOrders"
      item-key="id"
      class="elevation-0"
      border
    >
      <template #item.status="{ item }">
        <v-chip
          :color="statusColor(item.status)"
          class="text-uppercase"
          label
          size="small"
        >
          {{ item.status }}
        </v-chip>
      </template>
      <template #item.total="{ item }">
        {{ formatCurrency(item.total) }}
      </template>
      <template #item.expectedDelivery="{ item }">
        {{ formatDate(item.expectedDelivery) }}
      </template>
      <template #item.actions="{ item }">
        <v-btn
          variant="text"
          size="small"
          :to="{ name: 'sales-orders', query: { orderId: item.id } }"
        >
          詳細
        </v-btn>
      </template>
      <template #no-data>
        <v-alert type="info" variant="tonal">
          条件に一致する受注がありません。フィルターを変更してください。
        </v-alert>
      </template>
    </v-data-table>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import type { SalesStatus } from '@/types/sales'

const statusOptions = ['すべて', '新規', '処理中', '出荷済み', '完了', 'キャンセル']
const salesRepOptions = ['すべて', '田中 太郎', '佐藤 花子', '鈴木 一郎', '高橋 由美']

const headers = [
  { title: '受注番号', key: 'orderNumber', sortable: true },
  { title: '顧客名', key: 'customer', sortable: true },
  { title: 'ステータス', key: 'status', sortable: true },
  { title: '受注金額', key: 'total', sortable: true },
  { title: '納期予定日', key: 'expectedDelivery', sortable: true },
  { title: '担当者', key: 'salesRep', sortable: true, width: 140 },
  { title: '', key: 'actions', sortable: false, width: 96 },
]

const filters = reactive({
  keyword: '',
  status: statusOptions[0],
  salesRep: salesRepOptions[0],
})

const salesStore = useSalesStore()
const { orders, isLoadingOrders } = storeToRefs(salesStore)

const filteredOrders = computed(() => {
  return orders.value.filter(order => {
    const matchKeyword =
      filters.keyword === '' ||
      Object.values(order).some(value =>
        String(value).toLowerCase().includes(filters.keyword.toLowerCase()),
      )

    const matchStatus = filters.status === 'すべて' || order.status === filters.status
    const matchRep = filters.salesRep === 'すべて' || order.salesRep === filters.salesRep

    return matchKeyword && matchStatus && matchRep
  })
})

const statusColor = (status: SalesStatus) => {
  const mapping: Record<SalesStatus, string> = {
    新規: 'primary',
    処理中: 'orange',
    出荷済み: 'teal',
    完了: 'success',
    キャンセル: 'error',
  }
  return mapping[status] ?? 'grey'
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(value)
}

const formatDate = (value: string) => {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(value))
}

const applyFilters = () => {
  salesStore.loadOrders({
    keyword: filters.keyword || undefined,
    status: filters.status === 'すべて' ? undefined : (filters.status as SalesStatus),
    salesRep: filters.salesRep === 'すべて' ? undefined : filters.salesRep,
  })
}

const refresh = () => {
  applyFilters()
}

onMounted(() => {
  salesStore.loadOrders()
})
</script>

<style scoped>
.sales-orders__filter-input {
  min-width: 200px;
  max-width: 240px;
}
</style>

