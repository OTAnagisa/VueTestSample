<template>
  <section>
    <header class="mb-6">
      <div class="d-flex flex-wrap align-center justify-space-between gap-4">
        <div>
          <h1 class="text-h5 font-weight-bold mb-1">販売管理</h1>
          <p class="text-body-2 text-medium-emphasis">
            受注・見積・案件のステータスをリアルタイムに確認しましょう。
          </p>
        </div>
        <div class="d-flex align-center gap-2">
          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
            :to="{ name: 'sales-orders' }"
          >
            新規受注
          </v-btn>
          <v-btn
            variant="tonal"
            prepend-icon="mdi-upload"
          >
            データをインポート
          </v-btn>
        </div>
      </div>
    </header>

    <RouterView />
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useSalesStore } from '@/stores/salesStore'

const salesStore = useSalesStore()

onMounted(() => {
  if (!salesStore.orders.length) {
    salesStore.loadOrders()
  }
})
</script>

