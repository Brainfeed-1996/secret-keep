import { useState, useEffect } from 'react'
import { Table, StatusBadge, formatDate } from '@/components'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Policy } from '@/stores/app-store'
import { Shield, Plus, Search } from 'lucide-react'

export function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = [
        {
          id: '1',
          name: 'Secrets lecture pour dév',
          effect: 'allow',
          actions: ['read'],
          resources: ['secret:db-*'],
          principals: ['group:developers'],
          priority: 100,
          created_at: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Refus API production',
          effect: 'deny',
          actions: ['delete', 'update'],
          resources: ['secret:prod-*'],
          principals: ['group:devs'],
          priority: 50,
          created_at: new Date().toISOString(),
        },
      ]
      setPolicies(data)
    } catch (error) {
      console.error('Failed to load policies:', error)
    } finally {
      setLoading(false)
    }
  }

  const filtered = policies.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', header: 'Nom', width: '25%' },
    {
      key: 'effect',
      header: 'Effet',
      width: '10%',
      render: (value: string) => (
        <Badge variant={value === 'allow' ? 'success' : 'danger'}>
          {value === 'allow' ? 'Autoriser' : 'Refuser'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '15%',
      render: (value: string[]) => (
        <div className="flex flex-wrap gap-1">
          {value.map((a) => (
            <Badge key={a} variant="secondary">{a}</Badge>
          ))}
        </div>
      ),
    },
    {
      key: 'principals',
      header: 'Principaux',
      width: '20%',
      render: (value: string[]) => (
        <div className="flex flex-wrap gap-1">
          {value.map((p) => (
            <Badge key={p} variant="outline">{p}</Badge>
          ))}
        </div>
      ),
    },
    {
      key: 'priority',
      header: 'Priorité',
      width: '10%',
      render: (v: number) => <Badge variant="secondary">{v}</Badge>,
    },
    {
      key: 'created_at',
      header: 'Créée le',
      width: '15%',
      render: (v: string) => formatDate(v),
    },
    {
      key: 'actions',
      header: 'Actions',
      width: '15%',
      render: () => (
        <Button variant="ghost" size="sm">Éditer</Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Politiques d'accès</h1>
          <p className="text-muted-foreground">Contrôlez l'accès aux secrets via des règles RBAC/ABAC</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nouvelle politique
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Toutes les politiques</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Rechercher..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 w-64"
              />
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
