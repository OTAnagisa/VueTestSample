import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCustomersStore } from '@/stores/customersStore'
import * as customersService from '@/services/customersService'
import type { CustomerSummary, SupportTicket } from '@/types/customers'

describe('customersStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  describe('loadCustomers', () => {
    it('loads customers successfully', async () => {
      const store = useCustomersStore()
      const mockCustomers: CustomerSummary[] = [
        {
          id: '1',
          name: 'A社',
          lifecycleStage: '契約中',
          totalRevenue: 1000000,
          lastContact: '2024-01-01',
          contactPerson: '田中',
        },
      ]

      vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue(mockCustomers)

      await store.loadCustomers()

      expect(store.customers).toEqual(mockCustomers)
      expect(store.isLoadingCustomers).toBe(false)
    })

    it('sets loading state correctly', async () => {
      const store = useCustomersStore()
      let resolvePromise: (value: CustomerSummary[]) => void
      const promise = new Promise<CustomerSummary[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(customersService, 'fetchCustomers').mockReturnValue(promise)

      const loadPromise = store.loadCustomers()
      expect(store.isLoadingCustomers).toBe(true)

      resolvePromise!([])
      await loadPromise

      expect(store.isLoadingCustomers).toBe(false)
    })

    it('prevents concurrent loading', async () => {
      const store = useCustomersStore()
      let resolvePromise: (value: CustomerSummary[]) => void
      const promise = new Promise<CustomerSummary[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(customersService, 'fetchCustomers').mockReturnValue(promise)

      store.loadCustomers()
      store.loadCustomers()

      expect(customersService.fetchCustomers).toHaveBeenCalledOnce()

      resolvePromise!([])
      await promise
    })

    it('handles errors gracefully', async () => {
      const store = useCustomersStore()
      const error = new Error('Network error')

      vi.spyOn(customersService, 'fetchCustomers').mockRejectedValue(error)

      await expect(store.loadCustomers()).rejects.toThrow('Network error')
      expect(store.isLoadingCustomers).toBe(false)
    })
  })

  describe('loadSupportTickets', () => {
    it('loads support tickets successfully', async () => {
      const store = useCustomersStore()
      const mockTickets: SupportTicket[] = [
        {
          id: '1',
          ticketNumber: 'T-001',
          customer: 'A社',
          subject: '問題発生',
          priority: '高',
          status: '対応中',
          assignedTo: '田中',
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
        },
      ]

      vi.spyOn(customersService, 'fetchSupportTickets').mockResolvedValue(mockTickets)

      await store.loadSupportTickets()

      expect(store.supportTickets).toEqual(mockTickets)
      expect(store.isLoadingTickets).toBe(false)
    })

    it('sets loading state correctly', async () => {
      const store = useCustomersStore()
      let resolvePromise: (value: SupportTicket[]) => void
      const promise = new Promise<SupportTicket[]>((resolve) => {
        resolvePromise = resolve
      })

      vi.spyOn(customersService, 'fetchSupportTickets').mockReturnValue(promise)

      const loadPromise = store.loadSupportTickets()
      expect(store.isLoadingTickets).toBe(true)

      resolvePromise!([])
      await loadPromise

      expect(store.isLoadingTickets).toBe(false)
    })
  })

  describe('customersByStage', () => {
    it('calculates customers by stage correctly', async () => {
      const store = useCustomersStore()
      const mockCustomers: CustomerSummary[] = [
        { id: '1', name: 'A', lifecycleStage: 'リード', totalRevenue: 0, lastContact: '', contactPerson: '' },
        { id: '2', name: 'B', lifecycleStage: 'リード', totalRevenue: 0, lastContact: '', contactPerson: '' },
        { id: '3', name: 'C', lifecycleStage: '契約中', totalRevenue: 0, lastContact: '', contactPerson: '' },
        { id: '4', name: 'D', lifecycleStage: 'カスタマー', totalRevenue: 0, lastContact: '', contactPerson: '' },
      ]

      vi.spyOn(customersService, 'fetchCustomers').mockResolvedValue(mockCustomers)

      await store.loadCustomers()

      expect(store.customersByStage).toEqual({
        リード: 2,
        商談中: 0,
        契約中: 1,
        カスタマー: 1,
      })
    })

    it('returns zeros when no customers', () => {
      const store = useCustomersStore()
      store.customers = []

      expect(store.customersByStage).toEqual({
        リード: 0,
        商談中: 0,
        契約中: 0,
        カスタマー: 0,
      })
    })
  })

  describe('ticketsByPriority', () => {
    it('calculates tickets by priority correctly', async () => {
      const store = useCustomersStore()
      const mockTickets: SupportTicket[] = [
        { id: '1', ticketNumber: 'T-001', customer: 'A', subject: '', priority: '高', status: '', assignedTo: '', createdAt: '', updatedAt: '' },
        { id: '2', ticketNumber: 'T-002', customer: 'B', subject: '', priority: '高', status: '', assignedTo: '', createdAt: '', updatedAt: '' },
        { id: '3', ticketNumber: 'T-003', customer: 'C', subject: '', priority: '中', status: '', assignedTo: '', createdAt: '', updatedAt: '' },
        { id: '4', ticketNumber: 'T-004', customer: 'D', subject: '', priority: '低', status: '', assignedTo: '', createdAt: '', updatedAt: '' },
      ]

      vi.spyOn(customersService, 'fetchSupportTickets').mockResolvedValue(mockTickets)

      await store.loadSupportTickets()

      expect(store.ticketsByPriority).toEqual({
        高: 2,
        中: 1,
        低: 1,
      })
    })

    it('returns zeros when no tickets', () => {
      const store = useCustomersStore()
      store.supportTickets = []

      expect(store.ticketsByPriority).toEqual({
        高: 0,
        中: 0,
        低: 0,
      })
    })
  })
})



