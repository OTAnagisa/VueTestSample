import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchInventoryProducts, fetchSuppliers } from '@/services/inventoryService'
import type { InventoryProduct, InventoryStatus, Supplier } from '@/types/inventory'

export const useInventoryStore = defineStore('inventory', () => {
  const products = ref<InventoryProduct[]>([])
  const suppliers = ref<Supplier[]>([])
  const isLoadingProducts = ref(false)
  const isLoadingSuppliers = ref(false)

  const loadProducts = async () => {
    if (isLoadingProducts.value) return

    isLoadingProducts.value = true
    try {
      products.value = await fetchInventoryProducts()
    } finally {
      isLoadingProducts.value = false
    }
  }

  const loadSuppliers = async () => {
    if (isLoadingSuppliers.value) return

    isLoadingSuppliers.value = true
    try {
      suppliers.value = await fetchSuppliers()
    } finally {
      isLoadingSuppliers.value = false
    }
  }

  const productStatusSummary = computed(() =>
    products.value.reduce<Record<InventoryStatus, number>>((acc, product) => {
      acc[product.stockStatus] = (acc[product.stockStatus] ?? 0) + 1
      return acc
    }, {
      安定: 0,
      警告: 0,
      欠品: 0,
    }),
  )

  const totalInventoryValue = computed(() =>
    products.value.reduce((acc, product) => acc + product.stockLevel, 0),
  )

  return {
    products,
    suppliers,
    isLoadingProducts,
    isLoadingSuppliers,
    loadProducts,
    loadSuppliers,
    productStatusSummary,
    totalInventoryValue,
  }
})

