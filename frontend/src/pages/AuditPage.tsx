import { useState, useEffect } from 'react'
import { Table, StatusBadge, formatRelativeTime, LoadingOverlay } from '@/components'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function AuditPage() {
  const [logs, setLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filterAction, setFilterAction] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    // Simuler des données pour la démo
    const actions = ['CREATE_SECRET', 'ROTATE_SECRET', 'REVOKE_SECRET', 'LOGIN', 'READ_SECRET', 'UPDATE_SECRET']
    const actorTypes = ['user', 'system', 'api']
    const simulated = Array.from({ length: 30 }, (_, i) => ({
      id: String(i + 1),
      action: actions[Math.floor(Math.random() * actions.length)],
      actor_type: actorTypes[Math.floor(Math.random() * actorTypes.length)],
      resource: 'secret:db-credentials',
      status: Math.random() > 0.1 ? 'success' : 'failure',
      error: Math.random() > 0.9 ? 'Permission denied' : undefined,
      created_at: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(),
    })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    setLogs(simulated)
    setLoading(false)
  }

  const filtered = logs.filter((l) => {
    if (filterAction !== 'all' && l.action !== filterAction) return false
    if (filterStatus !== 'all' && l.status !== filterStatus) return false
    return true
  })

  const columns = [
    {
      key: 'action',
      header: 'Action',
      render: (value: string) => <Badge variant="outline">{value}</Badge>,
    },
    { key: 'actor_type', header: 'Acteur', width: '10%' },
    { key: 'resource', header: 'Ressource', width: '20%' },
    {
      key: 'status',
      header: 'Statut',
      width: '10%',
      render: (value: string) => (
        <Badge variant={value === 'success' ? 'success' : 'danger'}>{value}</Badge>
      ),
    },
    {
      key: 'error',
      header: 'Erreur',
      width: '25%',
      render: (value: string) => value || <span className="text-muted-foreground">—</span>,
    },
    {
      key: 'created_at',
      header: 'Date',
      width: '15%',
      render: (v: string) => formatRelativeTime(v),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Logs d'audit</h1>
        <p className="text-muted-foreground">Traçabilité complète de toutes les opérations</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Journal des événements</CardTitle>
            <div className="flex items-center space-x-4">
              <Select value={filterAction} onValueChange={setFilterAction}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Action" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="CREATE_SECRET">Création</SelectItem>
                  <SelectItem value="ROTATE_SECRET">Rotation</SelectItem>
                  <SelectItem value="REVOKE_SECRET">Révocation</SelectItem>
                  <SelectItem value="LOGIN">Connexion</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="success">Succès</SelectItem>
                  <SelectItem value="failure">Échec</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table data={filtered} columns={columns} isLoading={loading} />
        </CardContent>
      </Card>
    </div>
  )
}
