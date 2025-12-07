<template>
  <v-list
    density="comfortable"
    nav
  >
    <template
      v-for="item in items"
      :key="item.title"
    >
      <AppNavigationItem
        :item="item"
        :mini="mini"
        color="primary"
        @select="handleSelect"
      />
    </template>
  </v-list>
</template>

<script setup lang="ts">
import { toRefs } from 'vue'
import AppNavigationItem from './AppNavigationItem.vue'

export type NavigationChild = {
  icon?: string
  title: string
  to?: unknown
}

export type NavigationItem = NavigationChild & {
  badge?: string | number
  children?: NavigationChild[]
}

const props = defineProps<{
  items: NavigationItem[]
  mini?: boolean
}>()

const emit = defineEmits<{
  (event: 'navigate', value: NavigationItem): void
}>()

const { items } = toRefs(props)

const handleSelect = (item: NavigationItem) => {
  emit('navigate', item)
}
</script>

