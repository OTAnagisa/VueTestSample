<template>
  <section class="settings-notifications">
    <v-card elevation="0" border class="mb-6">
      <v-card-title>通知チャンネル</v-card-title>
      <v-card-text>
        <v-radio-group v-model="preferences.primaryChannel" inline>
          <v-radio label="メール" value="email" />
          <v-radio label="Slack" value="slack" />
          <v-radio label="アプリ内" value="in-app" />
        </v-radio-group>
      </v-card-text>
    </v-card>

    <v-card elevation="0" border>
      <v-card-title>通知カテゴリ</v-card-title>
      <v-card-text>
        <v-skeleton-loader
          v-if="isLoadingNotifications && !localCategories.length"
          type="card"
        />
        <v-row v-else>
          <v-col
            v-for="category in localCategories"
            :key="category.key"
            cols="12"
            md="6"
          >
            <v-card variant="tonal" color="primary">
              <v-card-title class="d-flex align-center justify-space-between">
                {{ category.title }}
                <v-switch
                  v-model="category.enabled"
                  hide-details
                  color="primary"
                />
              </v-card-title>
              <v-divider />
              <v-card-text>
                <v-checkbox
                  v-for="option in category.options"
                  :key="option.key"
                  v-model="option.enabled"
                  :label="option.label"
                  density="comfortable"
                  hide-details
                />
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <div class="d-flex justify-end gap-2 mt-4">
          <v-btn variant="tonal" @click="resetChanges">キャンセル</v-btn>
          <v-btn color="primary" :loading="isLoadingNotifications" @click="saveNotifications">
            保存する
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/settingsStore'
import type { NotificationCategory } from '@/types/settings'

const preferences = reactive({
  primaryChannel: 'email',
})

const settingsStore = useSettingsStore()
const { notificationCategories, isLoadingNotifications } = storeToRefs(settingsStore)

const localCategories = ref<NotificationCategory[]>([])

watch(
  notificationCategories,
  (value) => {
    localCategories.value = value.map(category => ({
      ...category,
      options: category.options.map(option => ({ ...option })),
    }))
  },
  { immediate: true },
)

const resetChanges = () => {
  localCategories.value = notificationCategories.value.map(category => ({
    ...category,
    options: category.options.map(option => ({ ...option })),
  }))
}

const saveNotifications = async () => {
  // 実際の保存処理はAPI仕様に合わせて実装してください
  console.info('Saving notification preferences', localCategories.value)
}

onMounted(() => {
  settingsStore.loadNotifications()
})
</script>

