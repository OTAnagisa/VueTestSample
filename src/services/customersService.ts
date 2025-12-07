import { httpClient } from './httpClient'
import { customerSummariesDemo, supportTicketsDemo } from '@/data/customersDemo'
import type { CustomerSummary, SupportTicket } from '@/types/customers'

const shouldUseDemo = () =>
  import.meta.env.VITE_USE_MSW !== 'true' && !import.meta.env.VITE_API_BASE_URL

export async function fetchCustomers(): Promise<CustomerSummary[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(customerSummariesDemo)
  }

  return httpClient.get<CustomerSummary[]>('/customers')
}

export async function fetchSupportTickets(): Promise<SupportTicket[]> {
  if (shouldUseDemo()) {
    return Promise.resolve(supportTicketsDemo)
  }

  return httpClient.get<SupportTicket[]>('/support/tickets')
}

