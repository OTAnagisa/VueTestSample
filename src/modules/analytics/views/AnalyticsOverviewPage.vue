<template>
  <section class="analytics-overview">
    <header class="d-flex flex-wrap align-center justify-space-between gap-4 mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">分析レポート</h1>
        <p class="text-body-2 text-medium-emphasis">
          販売・顧客・在庫の動きを可視化し、意思決定を支援します。
        </p>
      </div>
      <div class="d-flex gap-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-chart-box-outline"
        >
          カスタムレポートを作成
        </v-btn>
        <v-btn
          variant="tonal"
          prepend-icon="mdi-download"
        >
          Excelエクスポート
        </v-btn>
      </div>
    </header>

    <v-row>
      <v-col cols="12" md="8">
        <v-card elevation="0" border class="mb-6">
          <v-card-title>売上推移（四半期）</v-card-title>
          <v-card-text>
            <v-skeleton-loader
              v-if="!salesTrend"
              type="image"
            />
            <v-sparkline
              v-else
              :labels="salesTrend.labels"
              :model-value="salesTrend.values"
              color="primary"
              line-width="3"
              label-size="12"
              padding="16"
            />
          </v-card-text>
        </v-card>

        <v-card elevation="0" border class="mb-6">
          <v-card-title>顧客セグメント別売上構成</v-card-title>
          <v-card-text>
            <v-skeleton-loader
              v-if="!segmentShare.length"
              type="paragraph"
            />
            <v-row v-else>
              <v-col
                v-for="segment in segmentShare"
                :key="segment.label"
                cols="12"
                md="6"
              >
                <v-progress-linear
                  :model-value="segment.value"
                  :color="segment.color"
                  striped
                  height="10"
                  class="mb-2"
                />
                <div class="d-flex justify-space-between text-caption">
                  <span>{{ segment.label }}</span>
                  <span>{{ segment.value }}%</span>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card elevation="0" border class="mb-6">
          <v-card-title>主要KPI</v-card-title>
          <v-card-text>
            <v-skeleton-loader
              v-if="!kpis.length"
              type="list-item-two-line"
            />
            <v-list
              v-else
              density="compact"
              lines="two"
            >
              <v-list-item
                v-for="kpi in kpis"
                :key="kpi.title"
              >
                <template #prepend>
                  <v-avatar
                    :color="kpi.color"
                    size="32"
                  >
                    <v-icon :icon="kpi.icon" />
                  </v-avatar>
                </template>
                <v-list-item-title>{{ kpi.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ kpi.value }}</v-list-item-subtitle>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>

        <v-card elevation="0" border>
          <v-card-title>アラート</v-card-title>
          <v-card-text>
            <v-skeleton-loader
              v-if="!alerts.length"
              type="list-item"
            />
            <template v-else>
              <v-alert
                v-for="alert in alerts"
                :key="alert.title"
                :type="alert.type"
                variant="tonal"
                class="mb-3"
              >
                <div class="font-weight-medium">
                  {{ alert.title }}
                </div>
                <div class="text-caption">
                  {{ alert.message }}
                </div>
              </v-alert>
            </template>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAnalyticsStore } from '@/stores/analyticsStore'

const analyticsStore = useAnalyticsStore()
const { salesTrend, segmentShare, kpis, alerts } = storeToRefs(analyticsStore)

onMounted(() => {
  if (!salesTrend.value) {
    analyticsStore.load()
  }
})
</script>

