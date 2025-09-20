import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { User, Clock, Activity, Shield, Edit, Save, Users } from 'lucide-react'

export function Profile({ user }) {
  const [editing, setEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.name || 'Traffic Authority',
    email: user?.email || 'authority@traffic.gov',
    role: user?.user_metadata?.role || 'admin',
    department: 'Traffic Control Division',
    badge: 'TC-001',
    phone: '+1 (555) 123-4567'
  })

  const activityLog = [
    { action: 'Activated EVP for ambulance route', time: '10 min ago', type: 'evp' },
    { action: 'Updated traffic signal timing', time: '25 min ago', type: 'control' },
    { action: 'Reviewed violation alert #VL-2024-0892', time: '1 hour ago', type: 'violation' },
    { action: 'Generated traffic report', time: '2 hours ago', type: 'report' },
    { action: 'System health check completed', time: '3 hours ago', type: 'system' }
  ]

  const userStats = {
    totalSessions: 247,
    averageSessionTime: '4h 32m',
    violationsProcessed: 1456,
    evpActivations: 89,
    systemOverrides: 23
  }

  const permissions = [
    { name: 'System Administration', granted: true },
    { name: 'Traffic Control', granted: true },
    { name: 'Violation Management', granted: true },
    { name: 'EVP Control', granted: true },
    { name: 'Report Generation', granted: true },
    { name: 'User Management', granted: true }
  ]

  const saveProfile = () => {
    setEditing(false)
    // Save profile data
    console.log('Saving profile:', profileData)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-white mb-2">User Profile</h1>
        <p className="text-gray-400">Manage your profile and view activity history</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2">
          <Card className="bg-white">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Profile Information</span>
                </CardTitle>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => editing ? saveProfile() : setEditing(true)}
                >
                  {editing ? <Save className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
                  {editing ? 'Save' : 'Edit'}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-6 mb-6">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="text-lg bg-blue-100 text-blue-600">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{profileData.name}</h3>
                  <p className="text-gray-600">{profileData.role}</p>
                  <Badge className="bg-blue-100 text-blue-800 mt-1">Badge: {profileData.badge}</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Full Name</label>
                  <Input
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    disabled={!editing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Email Address</label>
                  <Input
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    disabled={!editing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Department</label>
                  <Input
                    value={profileData.department}
                    onChange={(e) => setProfileData({...profileData, department: e.target.value})}
                    disabled={!editing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Phone Number</label>
                  <Input
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    disabled={!editing}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* User Statistics */}
        <div>
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5" />
                <span>Statistics</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{userStats.totalSessions}</div>
                <p className="text-sm text-gray-600">Total Sessions</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{userStats.averageSessionTime}</div>
                <p className="text-sm text-gray-600">Avg Session Time</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{userStats.violationsProcessed}</div>
                <p className="text-sm text-gray-600">Violations Processed</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{userStats.evpActivations}</div>
                <p className="text-sm text-gray-600">EVP Activations</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{userStats.systemOverrides}</div>
                <p className="text-sm text-gray-600">System Overrides</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Log */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activityLog.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`p-1 rounded-full mt-1 ${
                    activity.type === 'evp' ? 'bg-red-100' :
                    activity.type === 'control' ? 'bg-blue-100' :
                    activity.type === 'violation' ? 'bg-orange-100' :
                    activity.type === 'report' ? 'bg-green-100' :
                    'bg-purple-100'
                  }`}>
                    <div className={`h-2 w-2 rounded-full ${
                      activity.type === 'evp' ? 'bg-red-600' :
                      activity.type === 'control' ? 'bg-blue-600' :
                      activity.type === 'violation' ? 'bg-orange-600' :
                      activity.type === 'report' ? 'bg-green-600' :
                      'bg-purple-600'
                    }`}></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Permissions */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Permissions & Access</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {permissions.map((permission, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm font-medium">{permission.name}</span>
                  <Badge 
                    className={
                      permission.granted 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }
                  >
                    {permission.granted ? 'Granted' : 'Denied'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Management */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5" />
            <span>User Management</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Users className="h-4 w-4 mr-2" />
              Manage Team
            </Button>
            <Button variant="outline">
              <Shield className="h-4 w-4 mr-2" />
              Security Settings
            </Button>
            <Button variant="outline">
              <Activity className="h-4 w-4 mr-2" />
              Download Activity Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}