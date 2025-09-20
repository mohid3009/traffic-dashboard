import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Badge } from './ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { MessageSquare, Send, Bell, Clock, AlertTriangle, CheckCircle } from 'lucide-react'

export function CloudEdgeMessaging() {
  const [newMessage, setNewMessage] = useState({ recipient: '', subject: '', body: '' })
  const [messages] = useState([
    {
      id: 1,
      from: 'Traffic Control Center',
      subject: 'System Maintenance Scheduled',
      body: 'Planned maintenance for intersection controllers tonight 2-4 AM',
      timestamp: '2024-09-19 14:30:00',
      type: 'info',
      status: 'sent'
    },
    {
      id: 2,
      from: 'AI Optimization Module',
      subject: 'Performance Alert',
      body: 'Traffic flow efficiency decreased by 8% at Main St intersection',
      timestamp: '2024-09-19 14:15:00',
      type: 'alert',
      status: 'delivered'
    },
    {
      id: 3,
      from: 'Emergency Services',
      subject: 'EVP Request Completed',
      body: 'Ambulance route Main St to Hospital completed successfully',
      timestamp: '2024-09-19 14:00:00',
      type: 'success',
      status: 'read'
    }
  ])

  const systemAlerts = [
    { type: 'warning', message: 'Camera feed offline at Highway 101', time: '5 min ago' },
    { type: 'info', message: 'AI optimization model updated', time: '12 min ago' },
    { type: 'error', message: 'Network connectivity issue resolved', time: '25 min ago' }
  ]

  const sendMessage = () => {
    console.log('Sending message:', newMessage)
    setNewMessage({ recipient: '', subject: '', body: '' })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-white mb-2">Cloud-Edge Event Messaging</h1>
        <p className="text-gray-400">System communications and alert management</p>
      </div>

      {/* Compose Message */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Send className="h-5 w-5" />
            <span>Compose Message</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Recipient</label>
              <Select value={newMessage.recipient} onValueChange={(value) => setNewMessage({...newMessage, recipient: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select recipient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-operators">All Operators</SelectItem>
                  <SelectItem value="emergency-services">Emergency Services</SelectItem>
                  <SelectItem value="maintenance-team">Maintenance Team</SelectItem>
                  <SelectItem value="supervisors">Supervisors</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <Input
              value={newMessage.subject}
              onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
              placeholder="Enter message subject"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <Textarea
              value={newMessage.body}
              onChange={(e) => setNewMessage({...newMessage, body: e.target.value})}
              placeholder="Enter your message here..."
              rows={4}
            />
          </div>
          
          <Button onClick={sendMessage} className="bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4 mr-2" />
            Send Message
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Recent Messages</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{message.subject}</h4>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        className={
                          message.type === 'alert' ? 'bg-red-100 text-red-800' :
                          message.type === 'success' ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'
                        }
                      >
                        {message.type}
                      </Badge>
                      <Badge variant="outline">{message.status}</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{message.body}</p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>From: {message.from}</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{message.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Alerts */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5" />
              <span>System Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {systemAlerts.map((alert, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className="mt-1">
                    {alert.type === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-600" />}
                    {alert.type === 'info' && <CheckCircle className="h-4 w-4 text-blue-600" />}
                    {alert.type === 'error' && <AlertTriangle className="h-4 w-4 text-red-600" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Message Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">147</div>
            <p className="text-sm text-gray-600">Messages Sent</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">98%</div>
            <p className="text-sm text-gray-600">Delivery Rate</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-2">12</div>
            <p className="text-sm text-gray-600">Pending Alerts</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white">
          <CardContent className="p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">3.2s</div>
            <p className="text-sm text-gray-600">Avg Response Time</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}