import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('secret-keep-auth')
    if (token) {
      const { state } = JSON.parse(token)
      if (state.token) {
        config.headers.Authorization = `Bearer ${state.token}`
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('secret-keep-auth')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
  user: {
    id: string
    email: string
    role: string
    tenant_id: string
  }
}

export interface SecretCreateRequest {
  name: string
  description?: string
  value: string
  tags?: Record<string, string>
  expires_in?: number
  rotation_policy?: {
    interval_days: number
  }
}

export interface SecretResponse {
  id: string
  name: string
  description?: string
  status: string
  version: number
  created_at: string
  updated_at: string
  last_rotated?: string
  next_rotation?: string
  expires_at?: string
  tags: Record<string, string>
}

export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },
  refresh: async (refreshToken: string): Promise<LoginResponse> => {
    const response = await api.post('/auth/refresh', { refresh_token: refreshToken })
    return response.data
  },
}

export const secretsApi = {
  list: async (params?: { status?: string; tag?: string; search?: string }): Promise<SecretResponse[]> => {
    const response = await api.get('/secrets', { params })
    return response.data
  },
  get: async (id: string): Promise<SecretResponse> => {
    const response = await api.get(`/secrets/${id}`)
    return response.data
  },
  create: async (data: SecretCreateRequest): Promise<SecretResponse> => {
    const response = await api.post('/secrets', data)
    return response.data
  },
  update: async (id: string, data: Partial<SecretCreateRequest>): Promise<SecretResponse> => {
    const response = await api.put(`/secrets/${id}`, data)
    return response.data
  },
  delete: async (id: string): Promise<void> => {
    await api.delete(`/secrets/${id}`)
  },
  rotate: async (id: string): Promise<SecretResponse> => {
    const response = await api.post(`/secrets/${id}/rotate`)
    return response.data
  },
  batchRotate: async (ids: string[]): Promise<void> => {
    await api.post('/secrets/rotate/batch', { ids })
  },
  revoke: async (id: string): Promise<SecretResponse> => {
    const response = await api.post(`/secrets/${id}/revoke`)
    return response.data
  },
}

export const policiesApi = {
  list: async (): Promise<Policy[]> => {
    const response = await api.get('/policies')
    return response.data
  },
  get: async (id: string): Promise<Policy> => {
    const response = await api.get(`/policies/${id}`)
    return response.data
  },
  create: async (data: Partial<Policy>): Promise<Policy> => {
    const response = await api.post('/policies', data)
    return response.data
  },
  update: async (id: string, data: Partial<Policy>): Promise<Policy> => {
    const response = await api.put(`/policies/${id}`, data)
    return response.data
  },
  delete: async (id: string): Promise<void> => {
    await api.delete(`/policies/${id}`)
  },
}

export const auditApi = {
  list: async (params?: { start_date?: string; end_date?: string; action?: string; actor_id?: string }): Promise<AuditLog[]> => {
    const response = await api.get('/audit/logs', { params })
    return response.data
  },
}

export const dashboardApi = {
  stats: async () => {
    const response = await api.get('/dashboard/stats')
    return response.data
  },
}

export default api
