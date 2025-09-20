import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Switch } from './ui/switch'
import { Alert, AlertDescription } from './ui/alert'
import { 
  Activity, 
  Power, 
  AlertTriangle, 
  Settings, 
  Monitor,
  PlayCircle,
  PauseCircle,
  RotateCcw
} from 'lucide-react'

export function ManualOverride() {
  const [emergencyMode, setEmergencyMode] = useState(false)
  const [systemStatus, setSystemStatus] = useState('normal')
  const [overrides, setOverrides] = useState({
    intersection1: false,
    intersection2: false,
    intersection3: false,
    intersection4: false
  })

  const intersections = [
    { id: 'intersection1', name: 'Main St & 1st Ave', status: 'normal', lastOverride: null },
    { id: 'intersection2', name: 'Highway 101 & Oak St', status: 'normal', lastOverride: null },
    { id: 'intersection3', name: 'Central Ave & Downtown', status: 'normal', lastOverride: null },
    { id: 'intersection4', name: 'Fire Station & Main St', status: 'normal', lastOverride: null }
  ]

  const toggleIntersectionOverride = (intersectionId) => {
    setOverrides(prev => ({
      ...prev,
      [intersectionId]: !prev[intersectionId]
    }))
  }

  const systemModes = [
    { id: 'normal', label: 'Normal Operation', color: 'bg-green-100 text-green-800' },
    { id: 'maintenance', label: 'Maintenance Mode', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'emergency', label: 'Emergency Override', color: 'bg-red-100 text-red-800' },
    { id: 'manual', label: 'Manual Control', color: 'bg-blue-100 text-blue-800' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">Manual Override & Emergency Control</h1>
        <p className="text-gray-400">Direct control over traffic management systems</p>
      </div>

      {/* Emergency Controls */}
      <Card className="bg-white border-red-200">
        <CardHeader className="bg-red-50">
          <CardTitle className="flex items-center space-x-2 text-red-800">
            <AlertTriangle className="h-5 w-5" />
            <span>Emergency Controls</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Emergency Mode</label>
                <Switch 
                  checked={emergencyMode}
                  onCheckedChange={setEmergencyMode}
                />
              </div>
              
              {emergencyMode && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-red-800">
                    Emergency mode activated. All traffic signals are under manual control.
                  </AlertDescription>
                </Alert>
              )}
            </div>
            
            <div className="space-y-2">
              <Button className="w-full bg-red-600 hover:bg-red-700">
                <Power className="h-4 w-4 mr-2" />
                System-Wide Emergency Stop
              </Button>
              <Button variant="outline" className="w-full border-red-300 text-red-700">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset All Overrides
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Mode Selection */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Traffic Mode Control</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {systemModes.map((mode) => (
              <div key={mode.id} className="text-center">
                <Button
                  variant={systemStatus === mode.id ? "default" : "outline"}
                  onClick={() => setSystemStatus(mode.id)}
                  className="w-full mb-2"
                >
                  {mode.label}
                </Button>
                <Badge className={mode.color}>{mode.id}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Individual Intersection Controls */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>Traffic Light System Override</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {intersections.map((intersection) => (
              <div key={intersection.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold">{intersection.name}</h4>
                    <p className="text-sm text-gray-600">Status: {intersection.status}</p>
                  </div>
                  <Badge 
                    className={overrides[intersection.id] ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}
                  >
                    {overrides[intersection.id] ? 'Override Active' : 'Normal'}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <Button size="sm" className="bg-red-600 hover:bg-red-700">
                    <PauseCircle className="h-4 w-4 mr-1" />
                    Red
                  </Button>
                  <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600">
                    <PauseCircle className="h-4 w-4 mr-1" />
                    Yellow  
                  </Button>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    <PlayCircle className="h-4 w-4 mr-1" />
                    Green
                  </Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Manual Override</span>
                  <Switch 
                    checked={overrides[intersection.id]}
                    onCheckedChange={() => toggleIntersectionOverride(intersection.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Logs */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Monitor className="h-5 w-5" />
            <span>System Logs & Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            <div className="text-sm p-2 bg-gray-50 rounded">
              <span className="text-gray-500">[2024-09-19 14:32:15]</span>
              <span className="ml-2">System initialized in normal mode</span>
            </div>
            <div className="text-sm p-2 bg-blue-50 rounded">
              <span className="text-gray-500">[2024-09-19 14:30:45]</span>
              <span className="ml-2">Manual override activated for Main St & 1st Ave</span>
            </div>
            <div className="text-sm p-2 bg-yellow-50 rounded">
              <span className="text-gray-500">[2024-09-19 14:28:32]</span>
              <span className="ml-2">Emergency vehicle priority cleared</span>
            </div>
            <div className="text-sm p-2 bg-green-50 rounded">
              <span className="text-gray-500">[2024-09-19 14:25:18]</span>
              <span className="ml-2">All systems operating normally</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">48/50</div>
            <p className="text-sm text-gray-600">Intersections Online</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">{Object.values(overrides).filter(Boolean).length}</div>
            <p className="text-sm text-gray-600">Active Overrides</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-2">2</div>
            <p className="text-sm text-gray-600">Maintenance Mode</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-2">{emergencyMode ? '1' : '0'}</div>
            <p className="text-sm text-gray-600">Emergency Active</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}