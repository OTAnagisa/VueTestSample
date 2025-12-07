<template>
  <section class="settings-integrations">
    <v-skeleton-loader
      v-if="isLoadingIntegrations"
      type="card"
    />
    <v-row v-else>
      <v-col
        v-for="integration in integrations"
        :key="integration.id"
        cols="12"
        md="6"
      >
        <v-card elevation="0" border>
          <v-card-title class="d-flex align-center justify-space-between">
            <div>
              <div class="text-subtitle-1 font-weight-medium">
                {{ integration.name }}
              </div>
              <div class="text-caption text-medium-emphasis">
                {{ integration.category }}
              </div>
            </div>
            <v-chip
              :color="integration.enabled ? 'success' : 'grey'"
              variant="tonal"
              size="small"
              label
            >
              {{ integration.enabled ? '有効' : '未設定' }}
            </v-chip>
          </v-card-title>
          <v-card-text>
            <p class="text-body-2 mb-4">
              {{ integration.description }}
            </p>
            <v-list density="compact">
              <v-list-item
                v-for="feature in integration.features"
                :key="feature"
                :title="feature"
                prepend-icon="mdi-check-circle-outline"
              />
            </v-list>
          </v-card-text>
          <v-card-actions>
            <v-btn
              variant="tonal"
              color="primary"
            >
              {{ integration.enabled ? '設定を編集' : '連携を開始' }}
            </v-btn>
            <v-btn
              variant="text"
              color="default"
            >
              ドキュメントを見る
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/settingsStore'

const settingsStore = useSettingsStore()
const { integrations, isLoadingIntegrations } = storeToRefs(settingsStore)

onMounted(() => {
  settingsStore.loadIntegrations()
})
</script>

