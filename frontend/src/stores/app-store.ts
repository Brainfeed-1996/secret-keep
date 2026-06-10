import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Secret {
  id: string
  name: string
  description?: string
  status: 'active' | 'revoked' | 'pending' | 'rotating'
  version: number
  created_at: string
  updated_at: string
  last_rotated?: string
  next_rotation?: string
  expires_at?: string
  tags: Record<string, string>
}

export interface AuditLog {
  id: string
  actor_type: 'user' | 'system' | 'api'
  action: string
  resource?: string
  status: 'success' | 'failure'
  error?: string
  created_at: string
}

export interface Policy {
  id: string
  name: string
  effect: 'allow' | 'deny'
  actions: string[]
  resources: string[]
  principals: string[]
  priority: number
}

export interface User {
  id: string
  email: string
  role: 'admin' | 'operator' | 'viewer'
  tenant_id: string
  last_login?: string
}

export interface AuthState {
  token: string | null
  user: User | null
  login: (token: string, user: User) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      login: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      isAuthenticated: () => get().token !== null,
    }),
    {
      name: 'secret-keep-auth',
    }
  )
)

export interface DashboardStats {
  activeSecrets: number
  rotationsInProgress: number
  recentRotations: { date: string; count: number }[]
  secretsByStatus: { name: string; value: number }[]
  recentAudits: AuditLog[]
  alerts: { id: string; message: string; level: 'info' | 'warning' | 'error' }[]
}

export interface SecretKeepStore {
  secrets: Secret[]
  setSecrets: (secrets: Secret[]) => void
  addSecret: (secret: Secret) => void
  updateSecret: (id: string, secret: Partial<Secret>) => void
  deleteSecret: (id: string) => void
  policies: Policy[]
  setPolicies: (policies: Policy[]) => void
  dashboardStats: DashboardStats | null
  setDashboardStats: (stats: DashboardStats | null) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
}

export const useStore = create<SecretKeepStore>()((set) => ({
  secrets: [],
  setSecrets: (secrets) => set({ secrets }),
  addSecret: (secret) => set((state) => ({ secrets: [...state.secrets, secret] })),
  updateSecret: (id, updates) => set((state) => ({
    secrets: state.secrets.map((s) => (s.id === id ? { ...s, ...updates } : s)),
  })),
  deleteSecret: (id) => set((state) => ({
    secrets: state.secrets.filter((s) => s.id !== id),
  })),
  policies: [],
  setPolicies: (policies) => set({ policies }),
  dashboardStats: null,
  setDashboardStats: (stats) => set({ dashboardStats: stats }),
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
}))
