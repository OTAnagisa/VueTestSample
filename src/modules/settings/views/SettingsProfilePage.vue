<template>
  <v-row class="settings-profile" dense>
    <v-col cols="12" md="4">
      <v-skeleton-loader
        v-if="isLoadingProfile && !profile.name"
        type="card"
        class="mb-6"
      />
      <v-card
        v-else
        elevation="0"
        border
        class="mb-6"
      >
        <v-card-text class="text-center">
          <v-avatar size="96" color="primary" class="mb-4">
            <span class="text-h4 font-weight-bold text-uppercase">
              {{ initials }}
            </span>
          </v-avatar>
          <div class="text-subtitle-1 font-weight-medium mb-1">
            {{ profile.name }}
          </div>
          <div class="text-caption text-medium-emphasis mb-4">
            {{ profile.role }}
          </div>
          <v-btn
            variant="tonal"
            prepend-icon="mdi-upload"
          >
            画像を変更
          </v-btn>
        </v-card-text>
      </v-card>

      <v-card elevation="0" border>
        <v-card-title>アカウントステータス</v-card-title>
        <v-card-text>
          <v-skeleton-loader
            v-if="isLoadingProfile && !profile.lastLogin"
            type="list-item"
          />
          <v-list
            v-else
            density="compact"
          >
            <v-list-item title="最終ログイン" :subtitle="profile.lastLogin ?? '取得中...'" />
            <v-list-item title="2 要素認証" subtitle="有効" />
            <v-list-item title="所属チーム" subtitle="Enterprise Ops" />
          </v-list>
        </v-card-text>
      </v-card>
    </v-col>

    <v-col cols="12" md="8">
      <v-card elevation="0" border class="mb-6">
        <v-card-title>プロフィール情報</v-card-title>
        <v-card-text>
          <v-form>
            <v-row dense>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="editableProfile.name"
                  label="氏名"
                  variant="outlined"
                  density="comfortable"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="editableProfile.email"
                  label="メールアドレス"
                  variant="outlined"
                  density="comfortable"
                  type="email"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="editableProfile.phone"
                  label="電話番号"
                  variant="outlined"
                  density="comfortable"
                />
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="editableProfile.language"
                  :items="languages"
                  label="表示言語"
                  variant="outlined"
                  density="comfortable"
                />
              </v-col>
              <v-col cols="12">
                <v-textarea
                  v-model="editableProfile.bio"
                  rows="3"
                  label="自己紹介"
                  variant="outlined"
                  density="comfortable"
                />
              </v-col>
            </v-row>
            <div class="d-flex justify-end gap-2 mt-4">
              <v-btn variant="tonal">キャンセル</v-btn>
              <v-btn
                color="primary"
                :loading="isLoadingProfile"
                @click="saveProfile"
              >
                保存する
              </v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>

      <v-card elevation="0" border>
        <v-card-title>署名設定</v-card-title>
        <v-card-text>
          <v-textarea
            v-model="editableProfile.signature"
            rows="4"
            variant="outlined"
            density="comfortable"
          />
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { onMounted, reactive, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/userStore'

const languages = ['日本語', 'English']

const userStore = useUserStore()
const { profile, initials, isLoading: isLoadingProfile } = storeToRefs(userStore)

const editableProfile = reactive({
  name: '',
  role: '',
  email: '',
  phone: '',
  language: '日本語',
  bio: '',
  signature: '',
  lastLogin: '',
})

watch(
  profile,
  (value) => {
    Object.assign(editableProfile, value)
  },
  { immediate: true },
)

const saveProfile = async () => {
  await userStore.saveProfile({
    ...editableProfile,
  })
}

onMounted(() => {
  userStore.loadProfile()
})
</script>

