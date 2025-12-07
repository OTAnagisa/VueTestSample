import { http, HttpResponse } from 'msw'
import { salesOrdersDemo, salesQuotesDemo } from '@/data/salesDemo'
import { customerSummariesDemo, supportTicketsDemo } from '@/data/customersDemo'
import { inventoryProductsDemo, suppliersDemo } from '@/data/inventoryDemo'
import { salesTrendDemo, segmentShareDemo, kpisDemo, alertsDemo } from '@/data/analyticsDemo'
import {
  userProfileDemo,
  teamMembersDemo,
  permissionTemplatesDemo,
  integrationsDemo,
  notificationCategoriesDemo,
  sessionsDemo,
} from '@/data/settingsDemo'
import { searchResultsDemo } from '@/data/searchDemo'

let userProfile = { ...userProfileDemo }

export const handlers = [
  http.get('/sales/orders', () => HttpResponse.json(salesOrdersDemo)),
  http.get('/sales/quotes', () => HttpResponse.json(salesQuotesDemo)),

  http.get('/customers', () => HttpResponse.json(customerSummariesDemo)),
  http.get('/support/tickets', () => HttpResponse.json(supportTicketsDemo)),

  http.get('/inventory/products', () => HttpResponse.json(inventoryProductsDemo)),
  http.get('/inventory/suppliers', () => HttpResponse.json(suppliersDemo)),

  http.get('/analytics/sales-trend', () => HttpResponse.json(salesTrendDemo)),
  http.get('/analytics/segment-share', () => HttpResponse.json(segmentShareDemo)),
  http.get('/analytics/kpis', () => HttpResponse.json(kpisDemo)),
  http.get('/analytics/alerts', () => HttpResponse.json(alertsDemo)),

  http.get('/settings/profile', () => HttpResponse.json(userProfile)),
  http.put('/settings/profile', async ({ request }) => {
    const updated = await request.json()
    userProfile = { ...userProfile, ...updated }
    return HttpResponse.json(userProfile)
  }),
  http.get('/settings/team', () => HttpResponse.json(teamMembersDemo)),
  http.get('/settings/permission-templates', () => HttpResponse.json(permissionTemplatesDemo)),
  http.get('/settings/integrations', () => HttpResponse.json(integrationsDemo)),
  http.get('/settings/notifications', () => HttpResponse.json(notificationCategoriesDemo)),
  http.get('/settings/sessions', () => HttpResponse.json(sessionsDemo)),

  http.get('/search', ({ request }) => {
    const url = new URL(request.url)
    const keyword = url.searchParams.get('q')?.toLowerCase() ?? ''
    const results = keyword
      ? searchResultsDemo.filter((item) =>
          `${item.title} ${item.description}`.toLowerCase().includes(keyword),
        )
      : []
    return HttpResponse.json(results)
  }),
]



