import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Alert, AlertDescription } from './ui/alert'
import { 
  Truck, 
  Play, 
  Square, 
  Clock, 
  Route,
  AlertCircle,
  CheckCircle,
  MapPin
} from 'lucide-react'
import { projectId, publicAnonKey } from '../utils/supabase/info'

export function EVPControl() {
  const [activeEVP, setActiveEVP] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchActiveEVP()
    const interval = setInterval(fetchActiveEVP, 5000)
    return () => clearInterval(interval)
  }, [])

  const fetchActiveEVP = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/evp/active`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setActiveEVP(data.activeEVP || [])
      }
    } catch (error) {
      console.log('Error fetching active EVP:', error)
    }
  }

  const activateEVP = async (route, vehicleType) => {
    setLoading(true)
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/evp/activate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          route,
          vehicleType,
          priority: 'high',
          requestedBy: 'Traffic Control Center'
        })
      })
      
      if (response.ok) {
        fetchActiveEVP()
      }
    } catch (error) {
      console.log('Error activating EVP:', error)
    } finally {
      setLoading(false)
    }
  }

  const predefinedRoutes = [
    {
      id: 'route-1',
      name: 'Hospital Route A',
      description: 'Main St → General Hospital',
      intersections: ['Main & 1st', 'Main & 2nd', 'Main & Hospital Ave'],
      estimatedTime: '3-5 minutes'
    },
    {
      id: 'route-2',
      name: 'Hospital Route B',
      description: 'Highway 101 → Medical Center',
      intersections: ['Hwy 101 & Oak', 'Oak & Medical Dr', 'Medical Dr & Center'],
      estimatedTime: '5-7 minutes'
    },
    {
      id: 'route-3',
      name: 'Fire Station Route',
      description: 'Fire Station → Downtown',
      intersections: ['Fire St & Main', 'Main & Central', 'Central & Downtown'],
      estimatedTime: '4-6 minutes'
    }
  ]

  const emergencyVehicles = [
    { type: 'ambulance', label: 'Ambulance', color: 'bg-red-100 text-red-800' },
    { type: 'fire', label: 'Fire Truck', color: 'bg-orange-100 text-orange-800' },
    { type: 'police', label: 'Police', color: 'bg-blue-100 text-blue-800' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Emergency Vehicle Priority Control</h1>
          <p className="text-gray-400">Manage green corridors for emergency vehicles</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-400">{activeEVP.length}</p>
            <p className="text-sm text-gray-400">Active EVP</p>
          </div>
        </div>
      </div>

      {/* Active EVP Sessions */}
      {activeEVP.length > 0 && (
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span>Active Emergency Vehicle Priority</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeEVP.map((evp, index) => (
                <div key={index} className="border border-green-200 rounded-lg p-4 bg-green-50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-600 p-2 rounded-full">
                        <Truck className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-800">{evp.vehicleType} - Active</h4>
                        <p className="text-sm text-green-700">{evp.route}</p>
                      </div>
                    </div>
                    <Badge className="bg-green-600">Priority: {evp.priority}</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-green-600" />
                      <span>Activated: {new Date(evp.activatedAt).toLocaleTimeString()}</span>
                    </div>
                    <Button size="sm" variant="outline" className="border-red-300 text-red-700">
                      <Square className="h-4 w-4 mr-1" />
                      Deactivate
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick EVP Activation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {emergencyVehicles.map((vehicle) => (
          <Card key={vehicle.type} className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Truck className="h-5 w-5" />
                <span>{vehicle.label} Priority</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Badge className={`${vehicle.color} w-full justify-center py-2`}>
                Emergency {vehicle.label}
              </Badge>
              
              <div className="space-y-2">
                {predefinedRoutes.map((route) => (
                  <Button
                    key={route.id}
                    variant="outline"
                    size="sm"
                    onClick={() => activateEVP(route.name, vehicle.type)}
                    disabled={loading}
                    className="w-full justify-start"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    {route.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Route Details */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Route className="h-5 w-5 text-blue-600" />
            <span>Predefined Emergency Routes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {predefinedRoutes.map((route) => (
              <div key={route.id} className="border rounded-lg p-4">
                <h4 className="font-semibold mb-2">{route.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{route.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">ETA: {route.estimatedTime}</span>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-1">Intersections:</p>
                    <div className="space-y-1">
                      {route.intersections.map((intersection, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-600">{intersection}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* EVP System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>System Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Response Time</span>
                <Badge className="bg-green-100 text-green-800">1.2 seconds</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Success Rate</span>
                <Badge className="bg-green-100 text-green-800">99.8%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Active Intersections</span>
                <Badge className="bg-blue-100 text-blue-800">48/50</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">System Status</span>
                <Badge className="bg-green-100 text-green-800">Operational</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Recent EVP Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 pb-2 border-b">
                <div className="bg-red-100 p-1 rounded">
                  <Truck className="h-4 w-4 text-red-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Ambulance - Hospital Route A</p>
                  <p className="text-xs text-gray-500">Completed 5 min ago</p>
                </div>
                <Badge variant="outline" className="text-xs">3:45</Badge>
              </div>
              
              <div className="flex items-center space-x-3 pb-2 border-b">
                <div className="bg-orange-100 p-1 rounded">
                  <Truck className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Fire Truck - Downtown Route</p>
                  <p className="text-xs text-gray-500">Completed 12 min ago</p>
                </div>
                <Badge variant="outline" className="text-xs">4:20</Badge>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-1 rounded">
                  <Truck className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Police - Emergency Response</p>
                  <p className="text-xs text-gray-500">Completed 18 min ago</p>
                </div>
                <Badge variant="outline" className="text-xs">2:30</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>EVP Instructions:</strong> Click on any route button under emergency vehicle types to activate priority signals. 
          The system will automatically create green corridors and notify affected intersections. 
          All activations are logged and monitored in real-time.
        </AlertDescription>
      </Alert>
    </div>
  )
}