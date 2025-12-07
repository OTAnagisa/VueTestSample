<template>
  <v-menu
    transition="fade-transition"
    location="bottom end"
  >
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="text"
        class="user-menu__button"
      >
        <v-avatar
          color="primary"
          size="36"
        >
          <span class="text-body-2 font-weight-bold text-uppercase">
            {{ initials }}
          </span>
        </v-avatar>

        <div class="user-menu__details d-none d-sm-flex">
          <span class="user-menu__name">{{ user.name }}</span>
          <span class="user-menu__role">{{ user.role }}</span>
        </div>

        <v-icon
          icon="mdi-menu-down"
          class="d-none d-sm-inline"
        />
      </v-btn>
    </template>

    <v-list density="comfortable">
      <v-list-item
        :title="user.name"
        :subtitle="user.email"
      >
        <template #prepend>
          <v-avatar
            color="primary"
            size="40"
          >
            {{ initials }}
          </v-avatar>
        </template>
      </v-list-item>
      <v-divider />
      <v-list-item
        prepend-icon="mdi-account-circle"
        title="プロフィールを開く"
        :to="{ name: 'settings-profile' }"
      />
      <v-list-item
        prepend-icon="mdi-bell-ring"
        title="通知設定"
        :to="{ name: 'settings-notifications' }"
      />
      <v-list-item
        prepend-icon="mdi-shield-lock"
        title="セキュリティ"
        :to="{ name: 'settings-security' }"
      />
      <v-divider />
      <v-list-item
        prepend-icon="mdi-logout"
        title="ログアウト"
        @click="handleLogout"
      />
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()

const user = computed(() => userStore.profile)

const initials = computed(() => {
  if (!user.value.name) return 'U'

  return user.value.name
    .split(/\s+/)
    .filter(Boolean)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 2) || 'U'
})

const handleLogout = () => {
  // 実際のログアウト処理は外部サービスとの認証連携に合わせて実装してください
  userStore.signOut()
}
</script>

<style scoped>
.user-menu__button {
  display: flex;
  align-items: center;
  gap: 12px;
  text-transform: none;
}

.user-menu__details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
}

.user-menu__name {
  font-weight: 600;
  font-size: 13px;
}

.user-menu__role {
  font-size: 12px;
  opacity: 0.7;
}
</style>

