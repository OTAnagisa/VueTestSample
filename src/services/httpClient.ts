type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
}

const getBaseUrl = () => import.meta.env.VITE_API_BASE_URL ?? ''

const buildUrl = (path: string) => {
  const baseUrl = getBaseUrl()
  if (!baseUrl) return path

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${baseUrl}${normalizedPath}`
}

interface RequestOptions<TBody> {
  method?: HttpMethod
  body?: TBody
  headers?: Record<string, string>
  query?: Record<string, string | number | boolean | null | undefined>
}

const buildQueryString = (query?: RequestOptions<unknown>['query']) => {
  if (!query) return ''
  const params = new URLSearchParams()

  Object.entries(query).forEach(([key, value]) => {
    if (value === null || value === undefined) return
    params.append(key, String(value))
  })

  const queryString = params.toString()
  return queryString ? `?${queryString}` : ''
}

export async function httpRequest<TResponse, TBody = unknown>(
  path: string,
  options: RequestOptions<TBody> = {},
): Promise<TResponse> {
  const url = `${buildUrl(path)}${buildQueryString(options.query)}`

  const response = await fetch(url, {
    method: options.method ?? 'GET',
    headers: {
      ...DEFAULT_HEADERS,
      ...options.headers,
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    const message = await response.text().catch(() => response.statusText)

    throw new Error(
      `[HTTP] ${response.status} ${response.statusText} - ${message}`,
    )
  }

  if (response.status === 204) {
    return undefined as TResponse
  }

  return response.json() as Promise<TResponse>
}

export const httpClient = {
  get: <TResponse>(path: string, options?: RequestOptions<never>) =>
    httpRequest<TResponse>(path, { ...options, method: 'GET' }),

  post: <TResponse, TBody>(path: string, body: TBody, options?: RequestOptions<TBody>) =>
    httpRequest<TResponse, TBody>(path, { ...options, method: 'POST', body }),

  put: <TResponse, TBody>(path: string, body: TBody, options?: RequestOptions<TBody>) =>
    httpRequest<TResponse, TBody>(path, { ...options, method: 'PUT', body }),

  patch: <TResponse, TBody>(path: string, body: TBody, options?: RequestOptions<TBody>) =>
    httpRequest<TResponse, TBody>(path, { ...options, method: 'PATCH', body }),

  delete: <TResponse>(path: string, options?: RequestOptions<never>) =>
    httpRequest<TResponse>(path, { ...options, method: 'DELETE' }),
}

