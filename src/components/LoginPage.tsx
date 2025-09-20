import React, { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Alert, AlertDescription } from './ui/alert'
import { Shield, Car } from 'lucide-react'
import { getSupabaseClient } from '../utils/supabase/client'
import { projectId, publicAnonKey } from '../utils/supabase/info'

const supabase = getSupabaseClient()

export function LoginPage({ onLogin }) {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password
      })

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          const signupResponse = await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/auth/signup`,
            {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${publicAnonKey}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
                name: 'Traffic Authority',
                role: 'admin'
              })
            }
          )

          if (signupResponse.ok) {
            const { data: loginData, error: loginError } =
              await supabase.auth.signInWithPassword({
                email: credentials.email,
                password: credentials.password
              })

            if (loginError) setError(loginError.message)
            else onLogin(loginData.user)
          } else {
            setError('Failed to create user account')
          }
        } else {
          setError(error.message)
        }
      } else {
        onLogin(data.user)
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleQuickLogin = () => {
    const mockUser = {
      id: 'mock-user-id',
      email: 'authority@traffic.gov',
      user_metadata: { name: 'Traffic Authority', role: 'admin' }
    }
    onLogin(mockUser)
  }

  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-white shadow-2xl">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-blue-600 p-3 rounded-full">
                <Car className="h-8 w-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl text-gray-900">
              Traffic Authority Dashboard
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Secure Access for Authorized Personnel
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <Alert className="border-red-200 bg-red-50">
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={credentials.email}
                  onChange={(e) =>
                    setCredentials({ ...credentials, email: e.target.value })
                  }
                  className="w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <Input
                  type="password"
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  className="w-full"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={loading}
              >
                <Shield className="h-4 w-4 mr-2" />
                {loading ? 'Authenticating...' : 'Secure Login'}
              </Button>
            </form>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>

            <Button
              onClick={handleQuickLogin}
              variant="outline"
              className="w-full border-green-300 text-green-700 hover:bg-green-50"
            >
              Quick Access (No Credentials Required)
            </Button>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800 font-medium mb-2">
                Default Credentials:
              </p>
              <p className="text-sm text-blue-700">
                Email: authority@traffic.gov
              </p>
              <p className="text-sm text-blue-700">
                Password: TrafficAuth2024
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
