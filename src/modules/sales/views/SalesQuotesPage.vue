<template>
  <div class="sales-quotes">
    <v-row class="mb-6">
      <v-col cols="12" md="4">
        <v-skeleton-loader
          v-if="isLoadingQuotes"
          type="card"
        />
        <v-card
          v-else
          elevation="0"
          border
        >
          <v-card-title>今月の見積総額</v-card-title>
          <v-card-text>
            <div class="text-h4 font-weight-bold mb-2">{{ totalQuoteAmount }}</div>
            <div class="text-caption text-success">先月比 +8.2%</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-skeleton-loader
          v-if="isLoadingQuotes"
          type="card"
        />
        <v-card
          v-else
          elevation="0"
          border
        >
          <v-card-title>受注転換率</v-card-title>
          <v-card-text>
            <div class="text-h4 font-weight-bold mb-2">{{ conversionRate }}</div>
            <div class="text-caption text-success">目標達成まで +12% です。</div>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-skeleton-loader
          v-if="isLoadingQuotes"
          type="card"
        />
        <v-card
          v-else
          elevation="0"
          border
        >
          <v-card-title>フォローアップ期限が近い見積</v-card-title>
          <v-card-text>
            <div class="text-h4 font-weight-bold mb-2">{{ urgentFollowUps }}</div>
            <div class="text-caption text-error">期限超過 {{ overdueFollowUps }} 件</div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card
      elevation="0"
      border
    >
      <v-skeleton-loader
        v-if="isLoadingQuotes"
        type="table"
      />
      <v-data-table
        v-else
        :headers="headers"
        :items="quotes"
        item-key="id"
        show-expand
      >
        <template #item.amount="{ item }">
          {{ formatCurrency(item.amount) }}
        </template>
        <template #item.expireAt="{ item }">
          {{ formatDate(item.expireAt) }}
        </template>
        <template #expanded-row="{ columns, item }">
          <tr>
            <td :colspan="columns.length">
              <div class="d-flex flex-wrap align-start gap-8 pa-4">
                <div class="flex-1 min-width-240">
                  <div class="text-subtitle-1 font-weight-medium mb-2">
                    提案内容
                  </div>
                  <p class="text-body-2 mb-0">
                    {{ item.notes }}
                  </p>
                </div>
                <div class="flex-1 min-width-240">
                  <div class="text-subtitle-1 font-weight-medium mb-2">
                    次回アクション
                  </div>
                  <v-list density="compact">
                    <v-list-item
                      v-for="action in item.nextActions"
                      :key="action.title"
                      :title="action.title"
                      :subtitle="formatDate(action.dueDate)"
                    >
                      <template #prepend>
                        <v-icon
                          icon="mdi-calendar-clock"
                          class="me-2"
                        />
                      </template>
                    </v-list-item>
                  </v-list>
                </div>
              </div>
            </td>
          </tr>
        </template>
        <template #no-data>
          <v-alert type="info" variant="tonal">
            見積データが存在しません。検索条件や期間を変更してください。
          </v-alert>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useSalesStore } from '@/stores/salesStore'

const headers = [
  { title: '見積番号', key: 'quoteNumber', sortable: true },
  { title: '顧客名', key: 'customer', sortable: true },
  { title: '担当者', key: 'owner', sortable: true },
  { title: '金額', key: 'amount', sortable: true },
  { title: 'ステータス', key: 'status', sortable: true },
  { title: '有効期限', key: 'expireAt', sortable: true, width: 140 },
]

const salesStore = useSalesStore()
const { quotes, isLoadingQuotes, orders } = storeToRefs(salesStore)

onMounted(() => {
  salesStore.loadQuotes()
})

const totalQuoteAmount = computed(() => {
  const total = quotes.value.reduce((sum, quote) => sum + quote.amount, 0)
  return formatCurrency(total)
})

const conversionRate = computed(() => {
  if (!quotes.value.length) return '0%'
  const converted = orders.value.length
  return `${Math.round((converted / quotes.value.length) * 100)}%`
})

const urgentFollowUps = computed(() => {
  const today = new Date()
  return quotes.value.filter(quote => {
    const diff = (new Date(quote.expireAt).getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    return diff >= 0 && diff <= 7
  }).length
})

const overdueFollowUps = computed(() => {
  const today = new Date()
  return quotes.value.filter(quote => new Date(quote.expireAt) < today).length
})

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
</script>

