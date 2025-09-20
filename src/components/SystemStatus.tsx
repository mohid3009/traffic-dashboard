import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Monitor, Wifi, AlertTriangle, CheckCircle, Activity, Server } from 'lucide-react'
import { projectId, publicAnonKey } from '../utils/supabase/info'

export function SystemStatus() {
  const [systemStatus, setSystemStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSystemStatus()
    const interval = setInterval(fetchSystemStatus, 10000)
    return () => clearInterval(interval)
  }, [])

  const fetchSystemStatus = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/system/status`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setSystemStatus(data.status)
      }
    } catch (error) {
      console.log('Error fetching system status:', error)
    } finally {
      setLoading(false)
    }
  }

  const deviceStatuses = [
    { id: 'cameras', name: 'Traffic Cameras', online: 45, total: 48, type: 'camera' },
    { id: 'sensors', name: 'Vehicle Sensors', online: 92, total: 96, type: 'sensor' },
    { id: 'signals', name: 'Traffic Signals', online: 47, total: 50, type: 'signal' },
    { id: 'controllers', name: 'Intersection Controllers', online: 48, total: 50, type: 'controller' }
  ]

  const networkStatus = {
    mainConnection: { status: 'online', latency: '12ms', bandwidth: '98%' },
    backupConnection: { status: 'standby', latency: '15ms', bandwidth: '95%' },
    edgeNodes: { active: 12, total: 15, status: 'operational' }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white">Loading system status...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-white mb-2">System Status & Monitoring</h1>
        <p className="text-gray-400">Real-time device and network monitoring</p>
      </div>

      {/* Overall System Health */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-green-600" />
            <span>Overall System Health</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-lg mb-2">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto" />
              </div>
              <p className="font-semibold">System Status</p>
              <Badge className="bg-green-100 text-green-800">Operational</Badge>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-lg mb-2">
                <Monitor className="h-8 w-8 text-blue-600 mx-auto" />
              </div>
              <p className="font-semibold">Uptime</p>
              <p className="text-lg font-bold">99.8%</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-lg mb-2">
                <Server className="h-8 w-8 text-purple-600 mx-auto" />
              </div>
              <p className="font-semibold">Performance</p>
              <p className="text-lg font-bold text-green-600">Excellent</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 p-4 rounded-lg mb-2">
                <AlertTriangle className="h-8 w-8 text-yellow-600 mx-auto" />
              </div>
              <p className="font-semibold">Alerts</p>
              <p className="text-lg font-bold text-yellow-600">3</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Device Status */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Monitor className="h-5 w-5" />
            <span>Device Monitoring</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deviceStatuses.map((device) => (
              <div key={device.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">{device.name}</h4>
                  <Badge 
                    className={
                      device.online === device.total 
                        ? 'bg-green-100 text-green-800' 
                        : device.online / device.total > 0.9 
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }
                  >
                    {device.online}/{device.total} Online
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Online Devices</span>
                    <span className="font-medium">{device.online}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Offline Devices</span>
                    <span className="font-medium text-red-600">{device.total - device.online}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Availability</span>
                    <span className="font-medium">{Math.round((device.online / device.total) * 100)}%</span>
                  </div>
                </div>
                
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300" 
                      style={{width: `${(device.online / device.total) * 100}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network Status */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wifi className="h-5 w-5" />
            <span>Network Connectivity</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-3">Primary Connection</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Status</span>
                  <Badge className="bg-green-100 text-green-800">{networkStatus.mainConnection.status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Latency</span>
                  <span className="text-sm font-medium">{networkStatus.mainConnection.latency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Bandwidth Usage</span>
                  <span className="text-sm font-medium">{networkStatus.mainConnection.bandwidth}</span>
                </div>
              </div>
            </div>
            
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-3">Backup Connection</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Status</span>
                  <Badge className="bg-yellow-100 text-yellow-800">{networkStatus.backupConnection.status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Latency</span>
                  <span className="text-sm font-medium">{networkStatus.backupConnection.latency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Bandwidth Usage</span>
                  <span className="text-sm font-medium">{networkStatus.backupConnection.bandwidth}</span>
                </div>
              </div>
            </div>
            
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-3">Edge Nodes</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Active Nodes</span>
                  <span className="text-sm font-medium">{networkStatus.edgeNodes.active}/{networkStatus.edgeNodes.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Status</span>
                  <Badge className="bg-green-100 text-green-800">{networkStatus.edgeNodes.status}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Coverage</span>
                  <span className="text-sm font-medium">{Math.round((networkStatus.edgeNodes.active / networkStatus.edgeNodes.total) * 100)}%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Logs */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Recent System Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            <div className="text-sm p-2 bg-green-50 rounded flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-gray-500">[2024-09-19 14:35:22]</span>
              <span>All systems operational - health check passed</span>
            </div>
            <div className="text-sm p-2 bg-blue-50 rounded flex items-center space-x-2">
              <Monitor className="h-4 w-4 text-blue-600" />
              <span className="text-gray-500">[2024-09-19 14:33:15]</span>
              <span>Traffic camera #23 came back online</span>
            </div>
            <div className="text-sm p-2 bg-yellow-50 rounded flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <span className="text-gray-500">[2024-09-19 14:30:08]</span>
              <span>High network latency detected on backup connection</span>
            </div>
            <div className="text-sm p-2 bg-green-50 rounded flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-gray-500">[2024-09-19 14:28:45]</span>
              <span>System maintenance completed successfully</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex space-x-4">
        <Button onClick={fetchSystemStatus} className="bg-blue-600 hover:bg-blue-700">
          <Activity className="h-4 w-4 mr-2" />
          Refresh Status
        </Button>
        <Button variant="outline">
          <Monitor className="h-4 w-4 mr-2" />
          View Detailed Logs
        </Button>
        <Button variant="outline">
          <AlertTriangle className="h-4 w-4 mr-2" />
          Generate Report
        </Button>
      </div>
    </div>
  )
}