<template>
  <section>
    <header class="d-flex align-center justify-space-between mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">ダッシュボード</h1>
        <p class="text-body-2 text-medium-emphasis">
          組織全体の重要指標をひと目で確認できます。
        </p>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-download"
        variant="elevated"
      >
        レポートを出力
      </v-btn>
    </header>

    <v-row>
      <v-col
        v-for="card in summaryCards"
        :key="card.title"
        cols="12"
        sm="6"
        md="3"
      >
        <v-skeleton-loader
          v-if="card.loading"
          type="list-item-three-line"
          class="pa-4"
        />
        <v-card
          v-else
          class="pa-4"
          elevation="0"
          border
        >
          <v-icon
            :icon="card.icon"
            :color="card.color"
            size="32"
            class="mb-3"
          />
          <div class="text-caption text-medium-emphasis">
            {{ card.title }}
          </div>
          <div class="text-h5 font-weight-bold">
            {{ card.value }}
          </div>
          <div
            v-if="card.trend !== undefined"
            class="text-caption"
            :class="card.trend >= 0 ? 'text-success' : 'text-error'"
          >
            {{ card.trend >= 0 ? '▲' : '▼' }} {{ Math.abs(card.trend) }}% vs. 先月
          </div>
        </v-card>
      </v-col>
    </v-row>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'
import { useCustomersStore } from '@/stores/customersStore'
import { useInventoryStore } from '@/stores/inventoryStore'
import { useAnalyticsStore } from '@/stores/analyticsStore'

const salesStore = useSalesStore()
const customersStore = useCustomersStore()
const inventoryStore = useInventoryStore()
const analyticsStore = useAnalyticsStore()

const { orders, isLoadingOrders } = storeToRefs(salesStore)
const { supportTickets, isLoadingTickets } = storeToRefs(customersStore)
const { products, isLoadingProducts } = storeToRefs(inventoryStore)
const { kpis, isLoading: isLoadingAnalytics } = storeToRefs(analyticsStore)

onMounted(async () => {
  await Promise.all([
    salesStore.loadOrders(),
    customersStore.loadSupportTickets(),
    inventoryStore.loadProducts(),
    analyticsStore.load(),
  ])
})

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(value)

const summaryCards = computed(() => {
  const totalSales = orders.value.reduce((sum, order) => sum + order.total, 0)

  return [
    {
      title: '月次売上',
      value: totalSales ? formatCurrency(totalSales) : '¥0',
      trend: 12.4,
      icon: 'mdi-cash-multiple',
      color: 'primary',
      loading: isLoadingOrders.value,
    },
    {
      title: '受注件数',
      value: `${orders.value.length} 件`,
      trend: 4.1,
      icon: 'mdi-cart-check',
      color: 'success',
      loading: isLoadingOrders.value,
    },
    {
      title: '主要KPI',
      value: kpis.value[0]?.value ?? '計測中',
      trend: undefined,
      icon: kpis.value[0]?.icon ?? 'mdi-finance',
      color: kpis.value[0]?.color ?? 'orange-darken-2',
      loading: isLoadingAnalytics.value,
    },
    {
      title: '対応中の案件',
      value: `${supportTickets.value.length} 件`,
      trend: -3.2,
      icon: 'mdi-headset',
      color: 'purple',
      loading: isLoadingTickets.value || isLoadingProducts.value,
    },
  ]
})
</script>

