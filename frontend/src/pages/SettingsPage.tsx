import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Save, Bell, Shield } from 'lucide-react'

export function SettingsPage() {
  const [settings, setSettings] = useState({
    rotationInterval: '90',
    notifications: true,
    mfaRequired: false,
    sessionTimeout: '24',
    logRetention: '365',
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Paramètres</h1>
        <p className="text-muted-foreground">Configuration de la plateforme</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Sécurité</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Authentification multifacteurs (MFA)</Label>
                <p className="text-sm text-muted-foreground">Exiger MFA pour tous les utilisateurs</p>
              </div>
              <Switch
                checked={settings.mfaRequired}
                onCheckedChange={(checked) => setSettings({ ...settings, mfaRequired: checked })}
              />
            </div>
            <div>
              <Label>Intervalle de rotation par défaut (jours)</Label>
              <Input
                type="number"
                value={settings.rotationInterval}
                onChange={(e) => setSettings({ ...settings, rotationInterval: e.target.value })}
                className="w-32"
              />
            </div>
            <div>
              <Label>Durée de session (heures)</Label>
              <Input
                type="number"
                value={settings.sessionTimeout}
                onChange={(e) => setSettings({ ...settings, sessionTimeout: e.target.value })}
                className="w-32"
              />
            </div>
            <div>
              <Label>Rétention des logs (jours)</Label>
              <Input
                type="number"
                value={settings.logRetention}
                onChange={(e) => setSettings({ ...settings, logRetention: e.target.value })}
                className="w-32"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label className="flex items-center space-x-2">
                  <Bell className="h-4 w-4" />
                  <span>Notifications</span>
                </Label>
                <p className="text-sm text-muted-foreground">Alertes par email pour événements critiques</p>
              </div>
              <Switch
                checked={settings.notifications}
                onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })}
              />
            </div>
          </CardContent>
          <div className="flex justify-end p-6">
            <Button>
              <Save className="mr-2 h-4 w-4" />
              Sauvegarder
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
