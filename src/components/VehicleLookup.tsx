import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Alert, AlertDescription } from './ui/alert'
import { 
  Search, 
  Car, 
  User, 
  Calendar, 
  AlertTriangle,
  DollarSign,
  FileText,
  Shield
} from 'lucide-react'
import { projectId, publicAnonKey } from '../utils/supabase/info'

export function VehicleLookup() {
  const [searchTerm, setSearchTerm] = useState('')
  const [vehicleData, setVehicleData] = useState(null)
  const [violations, setViolations] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setError('Please enter a license plate number')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/vehicles/${encodeURIComponent(searchTerm.trim())}`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setVehicleData(data.vehicle)
        setViolations(data.violations)
      } else {
        setError('Failed to fetch vehicle data')
      }
    } catch (error) {
      console.log('Error searching vehicle:', error)
      setError('Error searching for vehicle')
    } finally {
      setLoading(false)
    }
  }

  const calculateTotalFines = () => {
    return violations.reduce((total, violation) => total + (violation.fine || 0), 0)
  }

  const getPenaltyRecommendation = (violationCount, totalFines) => {
    if (violationCount >= 5 || totalFines >= 500) {
      return {
        level: 'severe',
        action: 'License Suspension Recommended',
        color: 'text-red-600',
        bgColor: 'bg-red-50'
      }
    } else if (violationCount >= 3 || totalFines >= 300) {
      return {
        level: 'high',
        action: 'Mandatory Traffic School',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50'
      }
    } else if (violationCount >= 1) {
      return {
        level: 'moderate',
        action: 'Fine Payment Required',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50'
      }
    } else {
      return {
        level: 'none',
        action: 'No Penalties',
        color: 'text-green-600',
        bgColor: 'bg-green-50'
      }
    }
  }

  const penalty = vehicleData ? getPenaltyRecommendation(violations.length, calculateTotalFines()) : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">Vehicle Lookup & Reports</h1>
        <p className="text-gray-400">Search vehicle records and violation history</p>
      </div>

      {/* Search Section */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Vehicle Search</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-4">
            <div className="flex-1">
              <Input
                placeholder="Enter license plate number (e.g., ABC123)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value.toUpperCase())}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="text-lg"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Search className="h-4 w-4 mr-2" />
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
          
          {error && (
            <Alert className="mt-4 border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-red-800">
                {error}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Vehicle Information */}
      {vehicleData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Car className="h-5 w-5 text-blue-600" />
                <span>Vehicle Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">License Plate</p>
                  <p className="text-lg font-semibold">{vehicleData.plateNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Registration Status</p>
                  <Badge 
                    variant={vehicleData.registered ? "default" : "destructive"}
                    className={vehicleData.registered ? "bg-green-100 text-green-800" : ""}
                  >
                    {vehicleData.registered ? 'Registered' : 'Unregistered'}
                  </Badge>
                </div>
              </div>

              {vehicleData.owner && (
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Owner</p>
                    <p className="font-medium">{vehicleData.owner}</p>
                  </div>
                </div>
              )}

              {vehicleData.model && (
                <div className="flex items-center space-x-2">
                  <Car className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-600">Vehicle Model</p>
                    <p className="font-medium">{vehicleData.model}</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Total Violations</p>
                  <p className="text-lg font-semibold text-red-600">{violations.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Penalty Information */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-orange-600" />
                <span>Penalty Assessment</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {penalty && (
                <div className={`p-4 rounded-lg ${penalty.bgColor}`}>
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className={`h-5 w-5 ${penalty.color}`} />
                    <p className={`font-semibold ${penalty.color}`}>{penalty.action}</p>
                  </div>
                  <p className="text-sm text-gray-700">
                    Based on {violations.length} violation(s) and ${calculateTotalFines()} in total fines
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <DollarSign className="h-6 w-6 text-red-600 mx-auto mb-1" />
                  <p className="text-sm text-gray-600">Total Fines</p>
                  <p className="text-xl font-bold text-red-600">${calculateTotalFines()}</p>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600 mx-auto mb-1" />
                  <p className="text-sm text-gray-600">Active Violations</p>
                  <p className="text-xl font-bold text-blue-600">{violations.filter(v => v.status !== 'resolved').length}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Button className="w-full bg-orange-600 hover:bg-orange-700">
                  Issue Penalty Notice
                </Button>
                <Button variant="outline" className="w-full">
                  Generate Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Violation History */}
      {violations.length > 0 && (
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Violation History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {violations.map((violation, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-red-100 p-2 rounded-full">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{violation.type}</h4>
                        <p className="text-sm text-gray-600">{violation.location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-red-600">${violation.fine}</p>
                      <Badge 
                        variant={violation.status === 'resolved' ? 'default' : 'destructive'}
                        className={violation.status === 'resolved' ? 'bg-green-100 text-green-800' : ''}
                      >
                        {violation.status}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(violation.timestamp).toLocaleString()}</span>
                    </div>
                    <Badge variant="outline" className={
                      violation.severity === 'high' ? 'border-red-300 text-red-700' :
                      violation.severity === 'medium' ? 'border-orange-300 text-orange-700' :
                      'border-gray-300 text-gray-700'
                    }>
                      {violation.severity} severity
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Search Examples */}
      {!vehicleData && (
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Quick Search Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Sample License Plates:</h4>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSearchTerm('ABC123')}
                  >
                    ABC123 (Has Violations)
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSearchTerm('XYZ789')}
                  >
                    XYZ789 (Has Violations)
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSearchTerm('CLEAN01')}
                  >
                    CLEAN01 (No Violations)
                  </Button>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Search Tips:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Enter the complete license plate number</li>
                  <li>• Letters will be automatically capitalized</li>
                  <li>• Results include violation history and penalties</li>
                  <li>• Use the examples to test the system</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}