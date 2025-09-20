import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { 
  Car, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Activity,
  Camera,
  MapPin,
  Gauge
} from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function Dashboard() {
  const [liveData, setLiveData] = useState({
    totalVehicles: 1247,
    averageSpeed: 38,
    activeAlerts: 7,
    systemStatus: 'online',
    lastUpdate: new Date().toLocaleTimeString()
  })

  const [violations, setViolations] = useState([])

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLiveData(prev => ({
        ...prev,
        totalVehicles: prev.totalVehicles + Math.floor(Math.random() * 10) - 5,
        averageSpeed: Math.max(25, Math.min(55, prev.averageSpeed + Math.floor(Math.random() * 6) - 3)),
        lastUpdate: new Date().toLocaleTimeString()
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const kpiCards = [
    {
      title: 'Total Vehicle Count',
      value: liveData.totalVehicles.toLocaleString(),
      icon: Car,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Average Speed',
      value: `${liveData.averageSpeed} mph`,
      icon: Gauge,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Active Alerts',
      value: liveData.activeAlerts,
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'System Status',
      value: 'Online',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ]

  const liveFeeds = [
    {
      id: 1,
      location: 'Main St & 1st Ave',
      image: 'https://images.unsplash.com/photo-1687657280605-9f2ca065ba59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwaW50ZXJzZWN0aW9uJTIwYWVyaWFsJTIwdmlld3xlbnwxfHx8fDE3NTgyNjk4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      vehicles: 23
    },
    {
      id: 2,
      location: 'Highway 101 North',
      image: 'https://images.unsplash.com/photo-1561565824-3b777e0452e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdod2F5JTIwdHJhZmZpYyUyMG1vbml0b3JpbmclMjBzeXN0ZW18ZW58MXx8fHwxNzU4MTQ2NDc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      vehicles: 67
    },
    {
      id: 3,
      location: 'Downtown Central',
      image: 'https://images.unsplash.com/photo-1581450342483-0337cdf14ee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwdHJhZmZpYyUyMG5pZ2h0JTIwc3VydmVpbGxhbmNlfGVufDF8fHx8MTc1ODI2OTg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      vehicles: 45
    },
    {
      id: 4,
      location: 'Security Checkpoint',
      image: 'https://images.unsplash.com/photo-1667396473517-19461ee8eb4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMGNhbWVyYSUyMHRyYWZmaWMlMjBtb25pdG9yaW5nfGVufDF8fHx8MTc1ODI2OTg2NHww&ixlib=rb-4.1.0&q=80&w=1080',
      status: 'active',
      vehicles: 12
    }
  ]

  const recentAlerts = [
    {
      id: 1,
      type: 'Red Light Violation',
      location: 'Main St & 1st Ave',
      time: '2 min ago',
      severity: 'high',
      plate: 'ABC123'
    },
    {
      id: 2,
      type: 'Speeding',
      location: 'Highway 101',
      time: '5 min ago',
      severity: 'medium',
      plate: 'XYZ789'
    },
    {
      id: 3,
      type: 'Wrong Way',
      location: 'Oak St',
      time: '12 min ago',
      severity: 'high',
      plate: 'DEF456'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Traffic Control Dashboard</h1>
          <p className="text-gray-400">Real-time monitoring and management system</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Last Updated</p>
          <p className="text-white">{liveData.lastUpdate}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index} className="bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                    <p className="text-2xl font-semibold text-gray-900">{kpi.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${kpi.bgColor}`}>
                    <Icon className={`h-6 w-6 ${kpi.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Map */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>Live Traffic Map</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1687657280605-9f2ca065ba59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwaW50ZXJzZWN0aW9uJTIwYWVyaWFsJTIwdmlld3xlbnwxfHx8fDE3NTgyNjk4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Traffic intersection aerial view"
                className="w-full h-64 object-cover rounded-lg"
              />
              <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm">
                Live
              </div>
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-2 rounded">
                <p className="text-sm">Flow Rate: Normal</p>
                <p className="text-sm">Congestion: Low</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <span>Recent Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{alert.type}</p>
                    <p className="text-sm text-gray-600">{alert.location}</p>
                    <p className="text-sm text-gray-500">Plate: {alert.plate}</p>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant={alert.severity === 'high' ? 'destructive' : 'secondary'}
                      className="mb-1"
                    >
                      {alert.severity}
                    </Badge>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Camera Feeds */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Camera className="h-5 w-5 text-blue-600" />
            <span>Live Camera Feeds</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {liveFeeds.map((feed) => (
              <div key={feed.id} className="relative">
                <ImageWithFallback
                  src={feed.image}
                  alt={`Camera feed from ${feed.location}`}
                  className="w-full h-32 object-cover rounded-lg"
                />
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
                  LIVE
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-2 rounded-b-lg">
                  <p className="text-xs font-medium">{feed.location}</p>
                  <p className="text-xs">{feed.vehicles} vehicles</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lane Analysis */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-green-600" />
            <span>Lane Performance Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-50 p-4 rounded-lg mb-2">
                <p className="text-2xl font-bold text-blue-600">Lane 1</p>
                <p className="text-sm text-gray-600">Left Turn</p>
              </div>
              <p className="text-sm">Avg Speed: 25 mph</p>
              <p className="text-sm">Vehicles: 156</p>
            </div>
            <div className="text-center">
              <div className="bg-green-50 p-4 rounded-lg mb-2">
                <p className="text-2xl font-bold text-green-600">Lane 2</p>
                <p className="text-sm text-gray-600">Straight</p>
              </div>
              <p className="text-sm">Avg Speed: 42 mph</p>
              <p className="text-sm">Vehicles: 289</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-50 p-4 rounded-lg mb-2">
                <p className="text-2xl font-bold text-orange-600">Lane 3</p>
                <p className="text-sm text-gray-600">Right Turn</p>
              </div>
              <p className="text-sm">Avg Speed: 28 mph</p>
              <p className="text-sm">Vehicles: 134</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}