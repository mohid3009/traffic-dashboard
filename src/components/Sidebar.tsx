import React from 'react'
import { 
  Home, 
  AlertTriangle, 
  Search, 
  Truck, 
  Settings as SettingsIcon, 
  Activity, 
  Zap, 
  MessageSquare, 
  Monitor, 
  User,
  LogOut,
  Car
} from 'lucide-react'
import { Button } from './ui/button'

const menuItems = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  { id: 'vehicle-lookup', label: 'Vehicle Lookup', icon: Search },
  { id: 'evp-control', label: 'EVP Control', icon: Truck },
  { id: 'manual-override', label: 'Manual Override', icon: Activity },
  { id: 'adaptive-signal', label: 'Adaptive Signals', icon: Zap },
  { id: 'messaging', label: 'Cloud Messaging', icon: MessageSquare },
  { id: 'system-status', label: 'System Status', icon: Monitor },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
  { id: 'profile', label: 'Profile', icon: User },
]

export function Sidebar({ currentPage, onNavigate, onLogout, user }) {
  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Car className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-semibold">Traffic Control</h2>
            <p className="text-sm text-gray-400">Authority Dashboard</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      {user && (
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="bg-green-600 p-2 rounded-full">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">
                {user.user_metadata?.name || user.email}
              </p>
              <p className="text-xs text-gray-400">
                {user.user_metadata?.role || 'Authority'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <Button
          onClick={onLogout}
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:text-white hover:bg-gray-800"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}