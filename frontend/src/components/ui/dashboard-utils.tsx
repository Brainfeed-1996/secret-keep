import React from 'react'

export function MetricCard({ title, value, change, icon, trend }: {
  title: string
  value: string | number
  change?: string
  icon: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
}) {
  const trendColors = {
    up: 'text-success',
    down: 'text-danger',
    neutral: 'text-muted-foreground',
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6 text-card-foreground">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <div className="rounded-lg bg-primary/10 p-2 text-primary">{icon}</div>
      </div>
      <div className="mt-4">
        <p className="text-3xl font-bold">{value}</p>
        {change && (
          <p className={`mt-1 text-sm ${trendColors[trend || 'neutral']}`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {change}
          </p>
        )}
      </div>
    </div>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    active: 'bg-success/10 text-success border-success/20',
    revoked: 'bg-danger/10 text-danger border-danger/20',
    pending: 'bg-warning/10 text-warning border-warning/20',
    rotating: 'bg-primary/10 text-primary border-primary/20',
  }

  const statusLabels: Record<string, string> = {
    active: 'Actif',
    revoked: 'Révoqué',
    pending: 'En attente',
    rotating: 'Rotation en cours',
  }

  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${colors[status] || 'bg-muted text-muted-foreground'}`}>
      {statusLabels[status] || status}
    </span>
  )
}

export function formatDate(dateString: string) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function formatRelativeTime(dateString: string) {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return 'il y a quelques secondes'
  if (diffInSeconds < 3600) return `il y a ${Math.floor(diffInSeconds / 60)} minutes`
  if (diffInSeconds < 86400) return `il y a ${Math.floor(diffInSeconds / 3600)} heures`
  if (diffInSeconds < 604800) return `il y a ${Math.floor(diffInSeconds / 86400)} jours`
  return formatDate(dateString)
}
