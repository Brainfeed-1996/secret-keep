import { useState, useEffect } from 'react'
import { dashboardApi } from '@/services/api'
import { MetricCard, StatusBadge, formatRelativeTime, LoadingOverlay } from '@/components/ui/dashboard-utils'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'
import { Activity, Lock, RefreshCw, AlertTriangle } from 'lucide-react'

export function DashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [recentAudits, setRecentAudits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // Simuler des données pour la démo
      setStats({
        activeSecrets: 42,
        rotationsInProgress: 3,
        totalRotationsWeek: 15,
        secretsByStatus: [
          { name: 'Actifs', value: 35 },
          { name: 'Rotation', value: 3 },
          { name: 'Révoqués', value: 4 },
        ],
        recentRotations: [
          { date: '2024-01-15', count: 3 },
          { date: '2024-01-16', count: 5 },
          { date: '2024-01-17', count: 4 },
          { date: '2024-01-18', count: 2 },
          { date: '2024-01-19', count: 1 },
        ],
      })
      setRecentAudits([
        { id: '1', action: 'CREATE_SECRET', actor_type: 'user', status: 'success', created_at: new Date(Date.now() - 3600000).toISOString() },
        { id: '2', action: 'ROTATE_SECRET', actor_type: 'system', status: 'success', created_at: new Date(Date.now() - 7200000).toISOString() },
        { id: '3', action: 'REVOKE_SECRET', actor_type: 'user', status: 'success', created_at: new Date(Date.now() - 10800000).toISOString() },
        { id: '4', action: 'LOGIN', actor_type: 'user', status: 'success', created_at: new Date(Date.now() - 14400000).toISOString() },
      ])
    } catch (error) {
      console.error('Failed to load dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <LoadingOverlay message="Chargement du tableau de bord..." />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-muted-foreground">Vue d'ensemble de la sécurité et de l'état des secrets</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Secrets actifs"
          value={stats?.activeSecrets ?? 0}
          change="+3 cette semaine"
          icon={<Lock className="h-4 w-4" />}
          trend="up"
        />
        <MetricCard
          title="Rotations en cours"
          value={stats?.rotationsInProgress ?? 0}
          change="2 programmées"
          icon={<RefreshCw className="h-4 w-4" />}
          trend="neutral"
        />
        <MetricCard
          title="Rotations (7j)"
          value={stats?.totalRotationsWeek ?? 0}
          change="En hausse"
          icon={<Activity className="h-4 w-4" />}
          trend="up"
        />
        <MetricCard
          title="Alertes"
          value="2"
          change="1 critique"
          icon={<AlertTriangle className="h-4 w-4" />}
          trend="down"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Répartition des secrets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.secretsByStatus?.map((item: any) => (
                <div key={item.name} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{item.name}</span>
                      <span className="text-sm text-muted-foreground">{item.value}</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-secondary">
                      <div
                        className="h-2 rounded-full bg-primary transition-all"
                        style={{ width: `${(item.value / (stats?.activeSecrets || 1)) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activité récente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAudits.map((audit) => (
                <div key={audit.id} className="flex items-start space-x-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <StatusBadge status={audit.status === 'success' ? 'active' : 'rejected'} />
                      <span className="text-sm font-medium">{audit.action}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {audit.actor_type} • {formatRelativeTime(audit.created_at)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
