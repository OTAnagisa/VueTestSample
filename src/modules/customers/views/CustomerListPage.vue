<template>
  <div class="customer-list">
    <v-row class="mb-6" dense>
      <v-col
        v-for="card in summaryCards"
        :key="card.title"
        cols="12"
        sm="6"
        md="3"
      >
        <v-skeleton-loader
          v-if="isLoadingCustomers"
          type="card"
        />
        <v-card
          v-else
          elevation="0"
          border
        >
          <v-card-text class="text-center">
            <div class="text-caption text-medium-emphasis">
              {{ card.title }}
            </div>
            <div class="text-h4 font-weight-bold">{{ card.value }}</div>
            <div
              v-if="card.note"
              class="text-caption"
              :class="card.variant"
            >
              {{ card.note }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card
      elevation="0"
      border
    >
      <v-skeleton-loader
        v-if="isLoadingCustomers"
        type="table"
      />
      <v-data-table
        v-else
        :headers="headers"
        :items="customers"
        item-key="id"
        show-select
      >
        <template #item.lifecycleStage="{ item }">
          <v-chip
            size="small"
            label
            :color="stageColor(item.lifecycleStage)"
          >
            {{ item.lifecycleStage }}
          </v-chip>
        </template>
        <template #item.annualRevenue="{ item }">
          {{ formatCurrency(item.annualRevenue) }}
        </template>
        <template #item.lastActivity="{ item }">
          {{ formatDate(item.lastActivity) }}
        </template>
        <template #no-data>
          <v-alert type="info" variant="tonal">
            顧客データが見つかりません。API設定をご確認ください。
          </v-alert>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useCustomersStore } from '@/stores/customersStore'
import type { CustomerLifecycleStage } from '@/types/customers'

const headers = [
  { title: '顧客名', key: 'name', sortable: true },
  { title: '業種', key: 'industry', sortable: true },
  { title: 'ステージ', key: 'lifecycleStage', sortable: true },
  { title: '担当者', key: 'accountOwner', sortable: true },
  { title: '年間売上', key: 'annualRevenue', sortable: true },
  { title: '最終対応日', key: 'lastActivity', sortable: true },
]

const customersStore = useCustomersStore()
const { customers, isLoadingCustomers, customersByStage } = storeToRefs(customersStore)

onMounted(() => {
  customersStore.loadCustomers()
})

const summaryCards = computed(() => [
  {
    title: 'アクティブ顧客',
    value: customers.value.length,
    note: customers.value.length ? '先月比 +16' : '',
    variant: 'text-success',
  },
  {
    title: '新規顧客（今月）',
    value: Math.round(customers.value.length * 0.06),
    note: '目標達成率 80%',
    variant: 'text-success',
  },
  {
    title: '離脱リスク顧客',
    value: customersByStage.value['商談中'],
    note: `対策要 ${Math.round(customersByStage.value['商談中'] / 2)}`,
    variant: 'text-error',
  },
  {
    title: '顧客満足度 (NPS)',
    value: 47,
    note: '前年同期 +4',
    variant: 'text-success',
  },
])

const stageColor = (stage: CustomerLifecycleStage) => {
  switch (stage) {
    case 'リード':
      return 'grey'
    case '商談中':
      return 'primary'
    case '契約中':
      return 'success'
    case 'カスタマー':
      return 'teal'
    default:
      return 'grey'
  }
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(value)
}

const formatDate = (value: string) => {
  return new Intl.DateTimeFormat('ja-JP').format(new Date(value))
}
</script>

