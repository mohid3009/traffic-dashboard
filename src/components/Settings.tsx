import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Switch } from './ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Badge } from './ui/badge'
import { Settings as SettingsIcon, Users, Bell, Shield, Database, Link } from 'lucide-react'

export function Settings() {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      sms: false,
      inApp: true,
      emergency: true
    },
    system: {
      autoBackup: true,
      maintenanceMode: false,
      debugMode: false
    },
    thresholds: {
      trafficAlert: 80,
      speedLimit: 55,
      responseTime: 30
    }
  })

  const userRoles = [
    { id: 'admin', name: 'Administrator', permissions: 'Full Access', users: 3 },
    { id: 'operator', name: 'Traffic Operator', permissions: 'Monitor & Control', users: 12 },
    { id: 'viewer', name: 'Read Only', permissions: 'View Only', users: 8 },
    { id: 'emergency', name: 'Emergency Services', permissions: 'EVP Control', users: 5 }
  ]

  const integrations = [
    { name: 'Emergency Services API', status: 'connected', type: 'critical' },
    { name: 'Weather Service', status: 'connected', type: 'standard' },
    { name: 'Traffic Analytics', status: 'disconnected', type: 'optional' },
    { name: 'Public Alert System', status: 'connected', type: 'critical' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-white mb-2">System Settings</h1>
        <p className="text-gray-400">Configure user roles, integrations, and system parameters</p>
      </div>

      {/* User Roles Management */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>User Roles & Permissions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {userRoles.map((role) => (
              <div key={role.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">{role.name}</h4>
                  <Badge variant="outline">{role.users} users</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-3">{role.permissions}</p>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">Edit Role</Button>
                  <Button size="sm" variant="outline">Manage Users</Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Users className="h-4 w-4 mr-2" />
              Add New Role
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notification Preferences</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">Email Notifications</label>
                <p className="text-sm text-gray-600">Receive alerts via email</p>
              </div>
              <Switch 
                checked={settings.notifications.email}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, email: checked }
                })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">SMS Alerts</label>
                <p className="text-sm text-gray-600">Critical alerts via SMS</p>
              </div>
              <Switch 
                checked={settings.notifications.sms}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, sms: checked }
                })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">In-App Notifications</label>
                <p className="text-sm text-gray-600">Show notifications in dashboard</p>
              </div>
              <Switch 
                checked={settings.notifications.inApp}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, inApp: checked }
                })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">Emergency Alerts</label>
                <p className="text-sm text-gray-600">Immediate alerts for emergencies</p>
              </div>
              <Switch 
                checked={settings.notifications.emergency}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  notifications: { ...settings.notifications, emergency: checked }
                })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5" />
              <span>System Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">Auto Backup</label>
                <p className="text-sm text-gray-600">Automatic data backup</p>
              </div>
              <Switch 
                checked={settings.system.autoBackup}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  system: { ...settings.system, autoBackup: checked }
                })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">Maintenance Mode</label>
                <p className="text-sm text-gray-600">Enable maintenance mode</p>
              </div>
              <Switch 
                checked={settings.system.maintenanceMode}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  system: { ...settings.system, maintenanceMode: checked }
                })}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <label className="font-medium">Debug Mode</label>
                <p className="text-sm text-gray-600">Enable detailed logging</p>
              </div>
              <Switch 
                checked={settings.system.debugMode}
                onCheckedChange={(checked) => setSettings({
                  ...settings,
                  system: { ...settings.system, debugMode: checked }
                })}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Customizable Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Traffic Alert Threshold (%)</label>
              <Input
                type="number"
                value={settings.thresholds.trafficAlert}
                onChange={(e) => setSettings({
                  ...settings,
                  thresholds: { ...settings.thresholds, trafficAlert: parseInt(e.target.value) }
                })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Speed Limit Default (mph)</label>
              <Input
                type="number"
                value={settings.thresholds.speedLimit}
                onChange={(e) => setSettings({
                  ...settings,
                  thresholds: { ...settings.thresholds, speedLimit: parseInt(e.target.value) }
                })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Response Time Threshold (sec)</label>
              <Input
                type="number"
                value={settings.thresholds.responseTime}
                onChange={(e) => setSettings({
                  ...settings,
                  thresholds: { ...settings.thresholds, responseTime: parseInt(e.target.value) }
                })}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Integrations */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Link className="h-5 w-5" />
            <span>External Integrations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {integrations.map((integration, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    integration.status === 'connected' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    <Link className={`h-4 w-4 ${
                      integration.status === 'connected' ? 'text-green-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium">{integration.name}</p>
                    <p className="text-sm text-gray-600">Type: {integration.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge 
                    className={
                      integration.status === 'connected' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }
                  >
                    {integration.status}
                  </Badge>
                  <Button size="sm" variant="outline">
                    {integration.status === 'connected' ? 'Configure' : 'Connect'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Save Settings */}
      <div className="flex space-x-4">
        <Button className="bg-green-600 hover:bg-green-700">
          <Database className="h-4 w-4 mr-2" />
          Save Settings
        </Button>
        <Button variant="outline">
          <Shield className="h-4 w-4 mr-2" />
          Export Configuration
        </Button>
        <Button variant="outline">
          Reset to Defaults
        </Button>
      </div>
    </div>
  )
}