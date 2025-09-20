import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { 
  AlertTriangle, 
  Search, 
  Filter, 
  Eye, 
  Clock,
  MapPin,
  Car
} from 'lucide-react'
import { projectId, publicAnonKey } from '../utils/supabase/info'

export function AlertPage({ onNavigateToVehicle }) {
  const [violations, setViolations] = useState([])
  const [filteredViolations, setFilteredViolations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [severityFilter, setSeverityFilter] = useState('all')

  useEffect(() => {
    fetchViolations()
  }, [])

  useEffect(() => {
    filterViolations()
  }, [violations, searchTerm, statusFilter, severityFilter])

  const fetchViolations = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-9ece9c0c/violations`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      })
      
      if (response.ok) {
        const data = await response.json()
        setViolations(data.violations || [])
      }
    } catch (error) {
      console.log('Error fetching violations:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterViolations = () => {
    let filtered = violations

    if (searchTerm) {
      filtered = filtered.filter(violation => 
        violation.plateNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        violation.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        violation.type?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(violation => violation.status === statusFilter)
    }

    if (severityFilter !== 'all') {
      filtered = filtered.filter(violation => violation.severity === severityFilter)
    }

    setFilteredViolations(filtered)
  }

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'high':
        return <Badge variant="destructive">High</Badge>
      case 'medium':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800">Medium</Badge>
      case 'low':
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'new':
        return <Badge className="bg-blue-100 text-blue-800">New</Badge>
      case 'confirmed':
        return <Badge className="bg-red-100 text-red-800">Confirmed</Badge>
      case 'under review':
        return <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
      case 'resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleViewVehicle = (plateNumber) => {
    if (onNavigateToVehicle) {
      onNavigateToVehicle(plateNumber)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white">Loading violations...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Traffic Violations & Alerts</h1>
          <p className="text-gray-400">Monitor and manage traffic violations in real-time</p>
        </div>
        <div className="flex items-center space-x-2">
          <AlertTriangle className="h-8 w-8 text-red-500" />
          <span className="text-2xl text-white">{filteredViolations.length}</span>
          <span className="text-gray-400">Active Alerts</span>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filter & Search</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by plate, location, or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="under review">Under Review</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>

            <Select value={severityFilter} onValueChange={setSeverityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            <Button onClick={() => {
              setSearchTerm('')
              setStatusFilter('all')
              setSeverityFilter('all')
            }}>
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Violations List */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Violation Records</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredViolations.length === 0 ? (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No violations found matching your criteria</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredViolations.map((violation) => (
                <div key={violation.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="bg-red-100 p-2 rounded-full">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{violation.type}</h3>
                        <p className="text-sm text-gray-600">ID: {violation.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getSeverityBadge(violation.severity)}
                      {getStatusBadge(violation.status)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Car className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">License Plate</p>
                        <p className="font-medium">{violation.plateNumber}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Location</p>
                        <p className="font-medium">{violation.location}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-600">Time</p>
                        <p className="font-medium">
                          {new Date(violation.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600">Penalty</p>
                      <p className="font-medium text-green-600">${violation.fine}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <div className="text-sm text-gray-500">
                      Status: {violation.status} • Severity: {violation.severity}
                    </div>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleViewVehicle(violation.plateNumber)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Vehicle
                      </Button>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Take Action
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-2">
              {violations.filter(v => v.severity === 'high').length}
            </div>
            <p className="text-sm text-gray-600">High Severity</p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-orange-600 mb-2">
              {violations.filter(v => v.severity === 'medium').length}
            </div>
            <p className="text-sm text-gray-600">Medium Severity</p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {violations.filter(v => v.status === 'new').length}
            </div>
            <p className="text-sm text-gray-600">New Alerts</p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {violations.filter(v => v.status === 'resolved').length}
            </div>
            <p className="text-sm text-gray-600">Resolved</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}