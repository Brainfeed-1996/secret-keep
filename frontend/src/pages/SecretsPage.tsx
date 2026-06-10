import { useState, useEffect } from 'react'
import { secretsApi } from '@/services/api'
import { MetricCard, StatusBadge, formatRelativeTime, Table, LoadingOverlay } from '@/components'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { Plus, RefreshCw, Trash2, Search } from 'lucide-react'
import type { Secret } from '@/stores/app-store'

export function SecretsPage() {
  const [secrets, setSecrets] = useState<Secret[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedSecret, setSelectedSecret] = useState<Secret | null>(null)

  useEffect(() => {
    loadSecrets()
  }, [])

  const loadSecrets = async () => {
    try {
      const data = await secretsApi.list()
      setSecrets(data)
    } catch (error) {
      console.error('Failed to load secrets:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredSecrets = secrets.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'name', header: 'Nom', width: '25%' },
    {
      key: 'status',
      header: 'Statut',
      width: '15%',
      render: (value: string) => <StatusBadge status={value} />,
    },
    {
      key: 'version',
      header: 'Version',
      width: '10%',
      render: (value: number) => <Badge variant="secondary">v{value}</Badge>,
    },
    { key: 'updated_at', header: 'Modifié', width: '20%', render: (v: string) => formatRelativeTime(v) },
    { key: 'expires_at', header: 'Expiration', width: '15%', render: (v: string) => v ? formatRelativeTime(v) : '—' },
    {
      key: 'actions',
      header: 'Actions',
      width: '15%',
      render: (_, item: Secret) => (
        <div className="flex space-x-2">
          <Button variant="ghost" size="icon" onClick={() => rotateSecret(item.id)}>
            <RefreshCw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => deleteSecret(item.id)}>
            <Trash2 className="h-4 w-4 text-danger" />
          </Button>
        </div>
      ),
    },
  ]

  const rotateSecret = async (id: string) => {
    try {
      await secretsApi.rotate(id)
      loadSecrets()
    } catch (error) {
      console.error('Failed to rotate secret:', error)
    }
  }

  const deleteSecret = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce secret ?')) return
    try {
      await secretsApi.delete(id)
      setSecrets((prev) => prev.filter((s) => s.id !== id))
    } catch (error) {
      console.error('Failed to delete secret:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Secrets</h1>
          <p className="text-muted-foreground">Gérez vos mots de passe, clés API et informations sensibles</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Nouveau secret
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Tous les secrets</CardTitle>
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
          <Table
            data={filteredSecrets}
            columns={columns}
            isLoading={loading}
          />
        </CardContent>
      </Card>

      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Créer un secret"
        size="lg"
      >
        <CreateSecretForm
          onSuccess={() => {
            setShowCreateModal(false)
            loadSecrets()
          }}
        />
      </Modal>
    </div>
  )
}

function CreateSecretForm({ onSuccess }: { onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    value: '',
    tags: '',
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await secretsApi.create({
        ...formData,
        tags: formData.tags ? Object.fromEntries(formData.tags.split(',').map(t => t.trim().split('='))) : {},
      })
      onSuccess()
    } catch (error) {
      console.error('Failed to create secret:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nom du secret *"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <Input
        label="Description"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />
      <Input
        label="Valeur *"
        type="password"
        value={formData.value}
        onChange={(e) => setFormData({ ...formData, value: e.target.value })}
        required
      />
      <Input
        label="Tags (clé=valeur, séparés par des virgules)"
        value={formData.tags}
        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
        placeholder="env=prod, team=backend"
      />
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onSuccess}>Annuler</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Création...' : 'Créer le secret'}</Button>
      </div>
    </form>
  )
}
