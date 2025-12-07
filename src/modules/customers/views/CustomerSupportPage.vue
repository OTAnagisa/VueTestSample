<template>
  <div class="customer-support">
    <v-card
      elevation="0"
      border
      class="mb-6"
    >
      <v-card-text>
        <div class="d-flex flex-wrap align-center gap-4">
          <v-select
            v-model="filters.status"
            :items="statusItems"
            label="ステータス"
            hide-details
            variant="outlined"
            class="customer-support__filter"
            @update:model-value="applyFilters"
          />
          <v-select
            v-model="filters.priority"
            :items="priorityItems"
            label="優先度"
            hide-details
            variant="outlined"
            class="customer-support__filter"
            @update:model-value="applyFilters"
          />
          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
          >
            案件を登録
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <v-skeleton-loader
      v-if="isLoadingTickets"
      type="card"
      class="mb-6"
    />

    <v-row v-else>
      <v-col
        v-for="ticket in filteredTickets"
        :key="ticket.id"
        cols="12"
        md="6"
        lg="4"
      >
        <v-card elevation="0" border>
          <v-card-title class="d-flex justify-space-between align-center">
            <span>{{ ticket.title }}</span>
            <v-chip
              size="small"
              :color="priorityColor(ticket.priority)"
              label
            >
              {{ ticket.priority }}
            </v-chip>
          </v-card-title>
          <v-card-subtitle class="d-flex align-center justify-space-between">
            <span>{{ ticket.customer }}</span>
            <v-chip
              size="small"
              color="primary"
              variant="tonal"
              label
            >
              {{ ticket.status }}
            </v-chip>
          </v-card-subtitle>
          <v-divider />
          <v-card-text>
            <p class="mb-3 text-body-2">
              {{ ticket.description }}
            </p>
            <div class="text-caption text-medium-emphasis mb-1">
              担当: {{ ticket.owner }}
            </div>
            <div class="text-caption text-medium-emphasis">
              最終更新: {{ formatDate(ticket.updatedAt) }}
            </div>
          </v-card-text>
          <v-card-actions>
            <v-btn
              variant="text"
              size="small"
            >
              詳細を開く
            </v-btn>
            <v-spacer />
            <v-btn
              variant="tonal"
              size="small"
              prepend-icon="mdi-check"
            >
              解決済みにする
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
import { useCustomersStore } from '@/stores/customersStore'
import type { SupportPriority } from '@/types/customers'

const statusItems = ['すべて', '対応中', '待機', '解決済み']
const priorityItems = ['すべて', '高', '中', '低']

const filters = reactive({
  status: statusItems[0],
  priority: priorityItems[0],
})

const customersStore = useCustomersStore()
const { supportTickets, isLoadingTickets } = storeToRefs(customersStore)

onMounted(() => {
  customersStore.loadSupportTickets()
})

const filteredTickets = computed(() => {
  return supportTickets.value.filter(ticket => {
    const matchesStatus =
      filters.status === 'すべて' || ticket.status === filters.status
    const matchesPriority =
      filters.priority === 'すべて' || ticket.priority === filters.priority
    return matchesStatus && matchesPriority
  })
})

const priorityColor = (priority: SupportPriority) => {
  const mapping: Record<SupportPriority, string> = {
    高: 'error',
    中: 'warning',
    低: 'info',
  }
  return mapping[priority] ?? 'grey'
}

const formatDate = (value: string) => {
  return new Intl.DateTimeFormat('ja-JP', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

const applyFilters = () => {
  // 現状はローカルフィルタリング。APIフィルターを利用する場合はここで呼び出し
}
</script>

<style scoped>
.customer-support__filter {
  min-width: 180px;
}
</style>

