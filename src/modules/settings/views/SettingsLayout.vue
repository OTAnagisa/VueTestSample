<template>
  <section class="settings-layout">
    <header class="d-flex flex-wrap align-center justify-space-between gap-4 mb-6">
      <div>
        <h1 class="text-h5 font-weight-bold mb-1">設定</h1>
        <p class="text-body-2 text-medium-emphasis">
          アカウント、チーム、連携サービスの設定を管理します。
        </p>
      </div>
    </header>

    <v-tabs
      v-model="activeTab"
      bg-color="transparent"
      color="primary"
      class="mb-6"
      show-arrows
    >
      <v-tab
        v-for="tab in tabs"
        :key="tab.value"
        :value="tab.value"
        :to="tab.to"
      >
        {{ tab.label }}
      </v-tab>
    </v-tabs>

    <RouterView />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  {
    value: 'profile',
    label: 'プロフィール',
    to: { name: 'settings-profile' },
  },
  {
    value: 'team',
    label: 'チーム',
    to: { name: 'settings-team' },
  },
  {
    value: 'integrations',
    label: '連携サービス',
    to: { name: 'settings-integrations' },
  },
  {
    value: 'notifications',
    label: '通知',
    to: { name: 'settings-notifications' },
  },
  {
    value: 'security',
    label: 'セキュリティ',
    to: { name: 'settings-security' },
  },
]

const activeTab = computed(() => {
  const current = tabs.find(tab => tab.to?.name === route.name)
  return current?.value ?? 'profile'
})
</script>

