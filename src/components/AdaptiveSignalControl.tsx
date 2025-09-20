import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Slider } from './ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Zap, Clock, TrendingUp, Settings, Brain, Play } from 'lucide-react'

export function AdaptiveSignalControl() {
  const [aiOptimization, setAiOptimization] = useState(true)
  const [selectedPreset, setSelectedPreset] = useState('rush-hour')
  const [customTiming, setCustomTiming] = useState({
    green: [30],
    yellow: [5],
    red: [25]
  })

  const presets = [
    { id: 'rush-hour', name: 'Rush Hour', description: 'Optimized for heavy traffic' },
    { id: 'off-peak', name: 'Off Peak', description: 'Shorter cycles for light traffic' },
    { id: 'night-mode', name: 'Night Mode', description: 'Extended cycles with pedestrian priority' },
    { id: 'event-mode', name: 'Event Mode', description: 'Special timing for events' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-white mb-2">Adaptive Signal Control</h1>
        <p className="text-gray-400">AI-powered traffic signal optimization</p>
      </div>

      {/* AI Optimization Status */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-purple-600" />
            <span>AI Optimization Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 p-4 rounded-lg mb-2">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto" />
              </div>
              <p className="font-semibold">Traffic Flow</p>
              <p className="text-2xl font-bold text-green-600">+15%</p>
              <p className="text-sm text-gray-600">Improvement</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-lg mb-2">
                <Clock className="h-8 w-8 text-blue-600 mx-auto" />
              </div>
              <p className="font-semibold">Wait Time</p>
              <p className="text-2xl font-bold text-blue-600">-23%</p>
              <p className="text-sm text-gray-600">Reduction</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 p-4 rounded-lg mb-2">
                <Zap className="h-8 w-8 text-purple-600 mx-auto" />
              </div>
              <p className="font-semibold">AI Status</p>
              <Badge className="bg-green-100 text-green-800">Active</Badge>
              <p className="text-sm text-gray-600 mt-1">Learning Mode</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timing Presets */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Signal Timing Presets</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Active Preset</label>
              <Select value={selectedPreset} onValueChange={setSelectedPreset}>
                <SelectTrigger>
                  <SelectValue placeholder="Select preset" />
                </SelectTrigger>
                <SelectContent>
                  {presets.map((preset) => (
                    <SelectItem key={preset.id} value={preset.id}>
                      {preset.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Play className="h-4 w-4 mr-2" />
                Apply Preset
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {presets.map((preset) => (
              <div key={preset.id} className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedPreset === preset.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'
              }`}>
                <h4 className="font-semibold mb-1">{preset.name}</h4>
                <p className="text-sm text-gray-600">{preset.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Custom Timing Controls */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Custom Signal Timing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Green Light Duration: {customTiming.green[0]} seconds</label>
              <Slider
                value={customTiming.green}
                onValueChange={(value) => setCustomTiming({...customTiming, green: value})}
                max={60}
                min={10}
                step={5}
                className="w-full"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Yellow Light Duration: {customTiming.yellow[0]} seconds</label>
              <Slider
                value={customTiming.yellow}
                onValueChange={(value) => setCustomTiming({...customTiming, yellow: value})}
                max={10}
                min={3}
                step={1}
                className="w-full"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Red Light Duration: {customTiming.red[0]} seconds</label>
              <Slider
                value={customTiming.red}
                onValueChange={(value) => setCustomTiming({...customTiming, red: value})}
                max={90}
                min={15}
                step={5}
                className="w-full"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Real-time Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Average Wait Time</span>
                <Badge className="bg-green-100 text-green-800">32 sec</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span>Queue Length</span>
                <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span>Flow Rate</span>
                <Badge className="bg-blue-100 text-blue-800">1,247 v/h</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span>Efficiency Score</span>
                <Badge className="bg-purple-100 text-purple-800">85%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>AI Learning Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Pattern Recognition</span>
                  <span className="text-sm">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Optimization Model</span>
                  <span className="text-sm">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{width: '78%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Prediction Accuracy</span>
                  <span className="text-sm">89%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{width: '89%'}}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}