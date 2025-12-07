<template>
  <section class="settings-team">
    <v-card elevation="0" border class="mb-6">
      <v-card-title class="d-flex align-center justify-space-between">
        チームメンバー
        <v-btn color="primary" prepend-icon="mdi-account-plus">
          メンバーを招待
        </v-btn>
      </v-card-title>
      <v-skeleton-loader
        v-if="isLoadingTeam"
        type="table"
      />
      <v-data-table
        v-else
        :headers="headers"
        :items="teamMembers"
        item-key="email"
        class="elevation-0"
      >
        <template #item.role="{ item }">
          <v-chip color="primary" variant="tonal" size="small" label>
            {{ item.role }}
          </v-chip>
        </template>
        <template #item.status="{ item }">
          <v-chip
            :color="item.status === 'アクティブ' ? 'success' : 'warning'"
            variant="tonal"
            size="small"
            label
          >
            {{ item.status }}
          </v-chip>
        </template>
        <template #item.actions="{ item }">
          <v-btn variant="text" size="small">
            編集
          </v-btn>
          <v-btn variant="text" size="small" color="error">
            削除
          </v-btn>
        </template>
        <template #no-data>
          <v-alert type="info" variant="tonal">
            チームメンバーがまだ追加されていません。
          </v-alert>
        </template>
      </v-data-table>
    </v-card>

    <v-card elevation="0" border>
      <v-card-title>権限テンプレート</v-card-title>
      <v-card-text>
        <v-skeleton-loader
          v-if="isLoadingTeam && !permissionTemplates.length"
          type="card"
        />
        <v-row v-else>
          <v-col
            v-for="template in permissionTemplates"
            :key="template.name"
            cols="12"
            md="4"
          >
            <v-card variant="tonal" :color="template.color">
              <v-card-title class="text-subtitle-1 font-weight-medium">
                {{ template.name }}
              </v-card-title>
              <v-card-text>
                <ul class="text-body-2 mb-0">
                  <li v-for="ability in template.abilities" :key="ability">
                    {{ ability }}
                  </li>
                </ul>
              </v-card-text>
              <v-card-actions>
                <v-btn variant="text" size="small">
                  編集
                </v-btn>
                <v-btn variant="text" size="small" color="primary">
                  適用
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/settingsStore'

const headers = [
  { title: '氏名', key: 'name' },
  { title: 'メール', key: 'email' },
  { title: 'ロール', key: 'role' },
  { title: '最終ログイン', key: 'lastLogin' },
  { title: 'ステータス', key: 'status' },
  { title: '', key: 'actions', sortable: false, width: 140 },
]

const settingsStore = useSettingsStore()
const {
  teamMembers,
  permissionTemplates,
  isLoadingTeam,
} = storeToRefs(settingsStore)

onMounted(() => {
  settingsStore.loadTeamMembers()
})
</script>

