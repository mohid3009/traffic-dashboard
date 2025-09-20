import React, { useState, useEffect } from 'react'
import { LoginPage } from './components/LoginPage'
import { Dashboard } from './components/Dashboard'
import { AlertPage } from './components/AlertPage'
import { VehicleLookup } from './components/VehicleLookup'
import { EVPControl } from './components/EVPControl'
import { ManualOverride } from './components/ManualOverride'
import { AdaptiveSignalControl } from './components/AdaptiveSignalControl'
import { CloudEdgeMessaging } from './components/CloudEdgeMessaging'
import { SystemStatus } from './components/SystemStatus'
import { Settings } from './components/Settings'
import { Profile } from './components/Profile'
import { Sidebar } from './components/Sidebar'
import { getSupabaseClient } from './utils/supabase/client'
import { projectId, publicAnonKey } from './utils/supabase/info'

const supabase = getSupabaseClient()

export default function App() {
  const [currentPage, setCurrentPage] = useState('login')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          setUser(session.user)
          setCurrentPage('dashboard')
        }
      } catch (error) {
        console.log('Session check error:', error)
      } finally {
        setLoading(false)
      }
    }

    checkSession()

    // Initialize sample data
    const initData = async () => {
      try {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/init-data`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
            'Content-Type': 'application/json'
          }
        })
        if (!response.ok) {
          console.log('Failed to initialize data')
        }
      } catch (error) {
        console.log('Error initializing data:', error)
      }
    }

    initData()
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentPage('dashboard')
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
      setCurrentPage('login')
    } catch (error) {
      console.log('Logout error:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-800 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (currentPage === 'login' || !user) {
    return <LoginPage onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'alerts':
        return <AlertPage onNavigateToVehicle={(plateNumber) => {
          setCurrentPage('vehicle-lookup')
          // Pass plate number to vehicle lookup component
        }} />
      case 'vehicle-lookup':
        return <VehicleLookup />
      case 'evp-control':
        return <EVPControl />
      case 'manual-override':
        return <ManualOverride />
      case 'adaptive-signal':
        return <AdaptiveSignalControl />
      case 'messaging':
        return <CloudEdgeMessaging />
      case 'system-status':
        return <SystemStatus />
      case 'settings':
        return <Settings />
      case 'profile':
        return <Profile user={user} />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-800 flex">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onLogout={handleLogout}
        user={user}
      />
      <main className="flex-1 p-6">
        {renderPage()}
      </main>
    </div>
  )
}