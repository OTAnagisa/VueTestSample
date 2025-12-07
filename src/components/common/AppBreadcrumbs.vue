<template>
  <v-breadcrumbs
    :items="items"
    class="app-breadcrumbs"
  >
    <template #prepend>
      <v-icon
        icon="mdi-home"
        class="me-2"
      />
    </template>
    <template #title="{ item }">
      <RouterLink
        v-if="item.to"
        :to="item.to"
        class="app-breadcrumbs__link"
      >
        {{ item.title }}
      </RouterLink>
      <span v-else>
        {{ item.title }}
      </span>
    </template>
  </v-breadcrumbs>
</template>

<script setup lang="ts">
export type BreadcrumbItem = {
  title: string
  to?: unknown
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<style scoped>
.app-breadcrumbs {
  font-size: 13px;
}

.app-breadcrumbs__link {
  text-decoration: none;
  color: inherit;
}
</style>

