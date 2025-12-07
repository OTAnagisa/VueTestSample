<template>
  <div class="app-layout">
    <v-navigation-drawer
      v-model="drawer"
      :rail="isMini"
      :permanent="!isMobile"
      :width="280"
      border="none"
      class="app-layout__drawer"
    >
      <div class="app-layout__brand">
        <v-img
          src="/favicon.ico"
          alt="Company logo"
          max-width="32"
          class="me-2"
        />
        <div class="app-layout__brand-text">
          <span class="app-layout__brand-title">Acme Suite</span>
          <span class="app-layout__brand-subtitle">Business Control Center</span>
        </div>
      </div>

      <AppNavigation
        :items="navigation"
        :mini="isMini"
        @navigate="handleNavigate"
      />
    </v-navigation-drawer>

    <v-app-bar
      flat
      height="64"
      class="app-layout__app-bar"
    >
      <v-app-bar-nav-icon
        class="d-md-none"
        @click.stop="drawer = !drawer"
      />

      <v-btn
        icon
        variant="text"
        class="d-none d-md-inline-flex"
        @click="isMini = !isMini"
      >
        <v-icon :icon="isMini ? 'mdi-menu-open' : 'mdi-menu'"/>
      </v-btn>

      <div class="app-layout__breadcrumbs">
        <AppBreadcrumbs :items="breadcrumbs"/>
      </div>

      <v-spacer />

      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        variant="outlined"
        density="comfortable"
        hide-details
        placeholder="検索..."
        class="app-layout__search d-none d-lg-flex"
        @keyup.enter="emitGlobalSearch"
      />

      <v-btn
        icon
        variant="text"
        class="d-inline-flex d-lg-none"
        @click="toggleSearch"
      >
        <v-icon icon="mdi-magnify" />
      </v-btn>

      <UserMenu class="ms-2" />
    </v-app-bar>

    <v-main class="app-layout__content">
      <v-container
        fluid
        class="py-6 px-6 px-md-8"
      >
        <RouterView v-slot="{ Component, route }">
          <Transition
            name="fade"
            mode="out-in"
          >
            <component
              :is="Component"
              :key="route.fullPath"
            />
          </Transition>
        </RouterView>
      </v-container>
    </v-main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { RouterView, useRoute, useRouter } from 'vue-router'
import AppBreadcrumbs from '@/components/common/AppBreadcrumbs.vue'
import AppNavigation, { type NavigationItem } from '@/components/navigation/AppNavigation.vue'
import UserMenu from '@/components/navigation/UserMenu.vue'
import { useUserStore } from '@/stores/userStore'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const drawer = ref(true)
const isMini = ref(false)
const search = ref('')
const { mobile } = useDisplay()

const navigation = computed<NavigationItem[]>(() => [
  {
    icon: 'mdi-view-dashboard',
    title: 'ダッシュボード',
    to: { name: 'dashboard' },
  },
  {
    icon: 'mdi-cash-register',
    title: '販売管理',
    children: [
      { title: '受注一覧', to: { name: 'sales-orders' } },
      { title: '見積管理', to: { name: 'sales-quotes' } },
    ],
  },
  {
    icon: 'mdi-account-group',
    title: '顧客管理',
    children: [
      { title: '顧客リスト', to: { name: 'customers-list' } },
      { title: 'サポート案件', to: { name: 'customers-support' } },
    ],
  },
  {
    icon: 'mdi-warehouse',
    title: '在庫管理',
    children: [
      { title: '商品管理', to: { name: 'inventory-products' } },
      { title: '仕入先', to: { name: 'inventory-suppliers' } },
    ],
  },
  {
    icon: 'mdi-chart-bar',
    title: '分析レポート',
    to: { name: 'analytics' },
  },
  {
    icon: 'mdi-cog-outline',
    title: '設定',
    children: [
      { title: 'プロフィール', to: { name: 'settings-profile' } },
      { title: 'チーム管理', to: { name: 'settings-team' } },
      { title: '連携サービス', to: { name: 'settings-integrations' } },
    ],
  },
])

const breadcrumbs = computed(() => {
  const segments = route.matched
    .filter(record => record.meta?.breadcrumb)
    .map(record => record.meta.breadcrumb as { title: string; to?: unknown })

  return [
    { title: 'ホーム', to: { name: 'dashboard' } },
    ...segments,
  ]
})

const isMobile = computed(() => mobile.value)

watch(isMobile, (value) => {
  if (value) {
    drawer.value = false
    isMini.value = true
  } else {
    drawer.value = true
    isMini.value = false
  }
}, { immediate: true })

const handleNavigate = (item: NavigationItem) => {
  if (item.to) {
    router.push(item.to)
  }
}

const emitGlobalSearch = () => {
  if (!search.value) return

  router.push({
    name: 'search',
    query: { q: search.value },
  })
}

const toggleSearch = () => {
  router.push({ name: 'search' })
}

onMounted(() => {
  drawer.value = !isMobile.value
  if (!userStore.isLoaded.value) {
    userStore.loadProfile()
  }
})
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
}

.app-layout__drawer {
  border-right: 1px solid rgb(var(--v-theme-on-surface-variant) / 0.12);
  padding-top: 12px;
}

.app-layout__brand {
  display: flex;
  align-items: center;
  padding: 0 16px 20px;
  gap: 12px;
}

.app-layout__brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
  font-size: 14px;
}

.app-layout__brand-title {
  font-weight: 600;
}

.app-layout__brand-subtitle {
  font-size: 11px;
  opacity: 0.66;
}

.app-layout__app-bar {
  border-bottom: 1px solid rgb(var(--v-theme-on-surface-variant) / 0.12);
  background: rgb(var(--v-theme-surface));
}

.app-layout__breadcrumbs {
  max-width: 480px;
  flex: 1;
}

.app-layout__search {
  max-width: 280px;
}

.app-layout__content {
  background-color: rgb(var(--v-theme-background));
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

