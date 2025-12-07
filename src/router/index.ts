/**
 * router/index.ts
 *
 * Centralized application routes with breadcrumbs metadata
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/modules/dashboard/views/DashboardOverview.vue'),
    meta: {
      breadcrumb: { title: 'ダッシュボード' },
      pageTitle: 'ダッシュボード',
    },
  },
  {
    path: '/search',
    name: 'search',
    component: () => import('@/modules/search/views/GlobalSearchPage.vue'),
    meta: {
      breadcrumb: { title: '検索結果' },
      pageTitle: '検索',
    },
  },
  {
    path: '/sales',
    component: () => import('@/modules/sales/views/SalesLayout.vue'),
    meta: {
      breadcrumb: { title: '販売管理' },
    },
    children: [
      {
        path: '',
        redirect: { name: 'sales-orders' },
      },
      {
        path: 'orders',
        name: 'sales-orders',
        component: () => import('@/modules/sales/views/SalesOrdersPage.vue'),
        meta: {
          breadcrumb: { title: '受注一覧' },
          pageTitle: '受注一覧',
        },
      },
      {
        path: 'quotes',
        name: 'sales-quotes',
        component: () => import('@/modules/sales/views/SalesQuotesPage.vue'),
        meta: {
          breadcrumb: { title: '見積管理' },
          pageTitle: '見積管理',
        },
      },
    ],
  },
  {
    path: '/customers',
    component: () => import('@/modules/customers/views/CustomersLayout.vue'),
    meta: {
      breadcrumb: { title: '顧客管理' },
    },
    children: [
      {
        path: '',
        redirect: { name: 'customers-list' },
      },
      {
        path: 'list',
        name: 'customers-list',
        component: () => import('@/modules/customers/views/CustomerListPage.vue'),
        meta: {
          breadcrumb: { title: '顧客リスト' },
          pageTitle: '顧客リスト',
        },
      },
      {
        path: 'support',
        name: 'customers-support',
        component: () => import('@/modules/customers/views/CustomerSupportPage.vue'),
        meta: {
          breadcrumb: { title: 'サポート案件' },
          pageTitle: 'サポート案件',
        },
      },
    ],
  },
  {
    path: '/inventory',
    component: () => import('@/modules/inventory/views/InventoryLayout.vue'),
    meta: {
      breadcrumb: { title: '在庫管理' },
    },
    children: [
      {
        path: '',
        redirect: { name: 'inventory-products' },
      },
      {
        path: 'products',
        name: 'inventory-products',
        component: () => import('@/modules/inventory/views/InventoryProductsPage.vue'),
        meta: {
          breadcrumb: { title: '商品管理' },
          pageTitle: '商品管理',
        },
      },
      {
        path: 'suppliers',
        name: 'inventory-suppliers',
        component: () => import('@/modules/inventory/views/InventorySuppliersPage.vue'),
        meta: {
          breadcrumb: { title: '仕入先' },
          pageTitle: '仕入先',
        },
      },
    ],
  },
  {
    path: '/analytics',
    name: 'analytics',
    component: () => import('@/modules/analytics/views/AnalyticsOverviewPage.vue'),
    meta: {
      breadcrumb: { title: '分析レポート' },
      pageTitle: '分析レポート',
    },
  },
  {
    path: '/settings',
    component: () => import('@/modules/settings/views/SettingsLayout.vue'),
    meta: {
      breadcrumb: { title: '設定' },
    },
    children: [
      {
        path: '',
        redirect: { name: 'settings-profile' },
      },
      {
        path: 'profile',
        name: 'settings-profile',
        component: () => import('@/modules/settings/views/SettingsProfilePage.vue'),
        meta: {
          breadcrumb: { title: 'プロフィール' },
          pageTitle: 'プロフィール設定',
        },
      },
      {
        path: 'team',
        name: 'settings-team',
        component: () => import('@/modules/settings/views/SettingsTeamPage.vue'),
        meta: {
          breadcrumb: { title: 'チーム管理' },
          pageTitle: 'チーム管理',
        },
      },
      {
        path: 'integrations',
        name: 'settings-integrations',
        component: () => import('@/modules/settings/views/SettingsIntegrationsPage.vue'),
        meta: {
          breadcrumb: { title: '連携サービス' },
          pageTitle: '連携サービス',
        },
      },
      {
        path: 'notifications',
        name: 'settings-notifications',
        component: () => import('@/modules/settings/views/SettingsNotificationsPage.vue'),
        meta: {
          breadcrumb: { title: '通知設定' },
          pageTitle: '通知設定',
        },
      },
      {
        path: 'security',
        name: 'settings-security',
        component: () => import('@/modules/settings/views/SettingsSecurityPage.vue'),
        meta: {
          breadcrumb: { title: 'セキュリティ' },
          pageTitle: 'セキュリティ設定',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/modules/system/views/NotFoundPage.vue'),
    meta: {
      breadcrumb: { title: 'ページが見つかりません' },
      pageTitle: '404 - Not Found',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
