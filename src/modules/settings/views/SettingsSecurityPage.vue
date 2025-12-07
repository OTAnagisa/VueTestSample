<template>
  <section class="settings-security">
    <v-row dense>
      <v-col cols="12" md="6">
        <v-card elevation="0" border class="mb-6">
          <v-card-title>パスワード</v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field
                type="password"
                label="現在のパスワード"
                variant="outlined"
                density="comfortable"
                class="mb-3"
              />
              <v-text-field
                type="password"
                label="新しいパスワード"
                variant="outlined"
                density="comfortable"
                class="mb-3"
              />
              <v-text-field
                type="password"
                label="新しいパスワード（確認）"
                variant="outlined"
                density="comfortable"
              />
              <div class="d-flex justify-end gap-2 mt-4">
                <v-btn variant="tonal">キャンセル</v-btn>
                <v-btn color="primary">変更する</v-btn>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card elevation="0" border class="mb-6">
          <v-card-title>多要素認証 (MFA)</v-card-title>
          <v-card-text>
            <v-switch
              v-model="mfaEnabled"
              color="primary"
              hide-details
              label="多要素認証を有効にする"
              class="mb-4"
            />
            <v-alert
              v-if="mfaEnabled"
              type="info"
              variant="tonal"
              class="mb-4"
            >
              認証アプリで QR コードをスキャンし、6桁のコードを入力してください。
            </v-alert>
            <v-btn
              v-if="mfaEnabled"
              variant="tonal"
              prepend-icon="mdi-qrcode"
            >
              QRコードを表示
            </v-btn>
          </v-card-text>
        </v-card>

        <v-card elevation="0" border>
          <v-card-title>セッション管理</v-card-title>
          <v-skeleton-loader
            v-if="isLoadingSessions"
            type="table"
          />
          <v-data-table
            v-else
            :headers="sessionHeaders"
            :items="sessions"
            item-key="device"
            hide-default-footer
          >
            <template #item.lastActive="{ item }">
              {{ item.lastActive }}
            </template>
            <template #item.actions="{ item }">
              <v-btn variant="text" size="small" color="error">
                強制ログアウト
              </v-btn>
            </template>
            <template #no-data>
              <v-alert type="info" variant="tonal">
                アクティブなセッションはありません。
              </v-alert>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/settingsStore'

const mfaEnabled = ref(true)

const sessionHeaders = [
  { title: 'デバイス', key: 'device' },
  { title: '場所', key: 'location' },
  { title: '最終アクセス', key: 'lastActive' },
  { title: '', key: 'actions', sortable: false, width: 120 },
]

const settingsStore = useSettingsStore()
const { sessions, isLoadingSessions } = storeToRefs(settingsStore)

onMounted(() => {
  settingsStore.loadSessions()
})
</script>

