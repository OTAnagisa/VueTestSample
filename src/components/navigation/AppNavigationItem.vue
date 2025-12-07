<template>
  <div>
    <v-list-group
      v-if="item.children?.length"
      prepend-icon=""
      :value="isActive"
      :color="color"
      :base-color="color"
    >
      <template #activator="{ props: activatorProps }">
        <v-list-item
          v-bind="activatorProps"
          :prepend-icon="item.icon"
          :title="item.title"
          :subtitle="item.badge ? `${item.badge} 件` : undefined"
          @click="handleSelect(item)"
        >
          <template
            v-if="item.badge"
            #append
          >
            <v-chip
              size="x-small"
              :color="color"
              variant="tonal"
            >
              {{ item.badge }}
            </v-chip>
          </template>
        </v-list-item>
      </template>

      <v-list-item
        v-for="child in item.children"
        :key="child.title"
        :value="child.to"
        :title="child.title"
        :prepend-icon="child.icon"
        :to="child.to"
        rounded="lg"
        class="ms-2"
      />
    </v-list-group>

    <v-list-item
      v-else
      :title="item.title"
      :prepend-icon="item.icon"
      :to="item.to"
      rounded="lg"
      @click="handleSelect(item)"
    >
      <template
        v-if="item.badge"
        #append
      >
        <v-chip
          size="x-small"
          :color="color"
          variant="flat"
        >
          {{ item.badge }}
        </v-chip>
      </template>
    </v-list-item>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { NavigationItem } from './AppNavigation.vue'

const props = defineProps<{
  item: NavigationItem
  mini?: boolean
  color?: string
}>()

const emit = defineEmits<{
  (event: 'select', value: NavigationItem): void
}>()

const route = useRoute()

const isActive = computed(() => {
  if (!props.item.children?.length) return false

  return props.item.children.some(child => {
    if (typeof child.to === 'string') {
      return route.path.startsWith(child.to)
    }

    if (child.to && typeof child.to === 'object' && 'name' in child.to) {
      return route.name === child.to.name
    }

    return false
  })
})

const handleSelect = (item: NavigationItem) => {
  if (!item.children?.length) {
    emit('select', item)
  }
}
</script>

