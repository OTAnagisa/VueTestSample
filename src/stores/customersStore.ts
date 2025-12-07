import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchCustomers, fetchSupportTickets } from '@/services/customersService'
import type {
  CustomerLifecycleStage,
  CustomerSummary,
  SupportPriority,
  SupportTicket,
} from '@/types/customers'

export const useCustomersStore = defineStore('customers', () => {
  const customers = ref<CustomerSummary[]>([])
  const supportTickets = ref<SupportTicket[]>([])
  const isLoadingCustomers = ref(false)
  const isLoadingTickets = ref(false)

  const loadCustomers = async () => {
    if (isLoadingCustomers.value) return

    isLoadingCustomers.value = true
    try {
      customers.value = await fetchCustomers()
    } finally {
      isLoadingCustomers.value = false
    }
  }

  const loadSupportTickets = async () => {
    if (isLoadingTickets.value) return

    isLoadingTickets.value = true
    try {
      supportTickets.value = await fetchSupportTickets()
    } finally {
      isLoadingTickets.value = false
    }
  }

  const customersByStage = computed(() =>
    customers.value.reduce<Record<CustomerLifecycleStage, number>>((acc, customer) => {
      acc[customer.lifecycleStage] = (acc[customer.lifecycleStage] ?? 0) + 1
      return acc
    }, {
      リード: 0,
      商談中: 0,
      契約中: 0,
      カスタマー: 0,
    }),
  )

  const ticketsByPriority = computed(() =>
    supportTickets.value.reduce<Record<SupportPriority, number>>((acc, ticket) => {
      acc[ticket.priority] = (acc[ticket.priority] ?? 0) + 1
      return acc
    }, {
      高: 0,
      中: 0,
      低: 0,
    }),
  )

  return {
    customers,
    supportTickets,
    isLoadingCustomers,
    isLoadingTickets,
    loadCustomers,
    loadSupportTickets,
    customersByStage,
    ticketsByPriority,
  }
})

