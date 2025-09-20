import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'jsr:@supabase/supabase-js@2'
import * as kv from './kv_store.tsx'

const app = new Hono()

app.use('*', cors({
  origin: '*',
  allowHeaders: ['*'],
  allowMethods: ['*'],
}))

app.use('*', logger(console.log))

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

// Authentication route for traffic authorities
app.post('/make-server-9ece9c0c/auth/signup', async (c) => {
  try {
    const { email, password, name, role } = await c.req.json()
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role: role || 'operator' },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    })

    if (error) {
      console.log('Signup error:', error)
      return c.json({ error: error.message }, 400)
    }

    return c.json({ success: true, user: data.user })
  } catch (error) {
    console.log('Signup exception:', error)
    return c.json({ error: 'Internal server error during signup' }, 500)
  }
})

// Get traffic violations
app.get('/make-server-9ece9c0c/violations', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    
    if (accessToken && accessToken !== Deno.env.get('SUPABASE_ANON_KEY')) {
      const { data: { user }, error } = await supabase.auth.getUser(accessToken)
      if (!user?.id) {
        return c.json({ error: 'Unauthorized' }, 401)
      }
    }

    const violations = await kv.getByPrefix('violation:')
    return c.json({ violations })
  } catch (error) {
    console.log('Error fetching violations:', error)
    return c.json({ error: 'Error fetching violations' }, 500)
  }
})

// Add new violation
app.post('/make-server-9ece9c0c/violations', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    
    if (accessToken && accessToken !== Deno.env.get('SUPABASE_ANON_KEY')) {
      const { data: { user }, error } = await supabase.auth.getUser(accessToken)
      if (!user?.id) {
        return c.json({ error: 'Unauthorized' }, 401)
      }
    }

    const violation = await c.req.json()
    const id = `violation:${Date.now()}`
    
    await kv.set(id, {
      ...violation,
      id,
      timestamp: new Date().toISOString(),
      status: 'new'
    })

    return c.json({ success: true, id })
  } catch (error) {
    console.log('Error adding violation:', error)
    return c.json({ error: 'Error adding violation' }, 500)
  }
})

// Vehicle lookup
app.get('/make-server-9ece9c0c/vehicles/:plateNumber', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    
    if (accessToken && accessToken !== Deno.env.get('SUPABASE_ANON_KEY')) {
      const { data: { user }, error } = await supabase.auth.getUser(accessToken)
      if (!user?.id) {
        return c.json({ error: 'Unauthorized' }, 401)
      }
    }

    const plateNumber = c.req.param('plateNumber')
    const vehicleData = await kv.get(`vehicle:${plateNumber}`)
    const violations = await kv.getByPrefix('violation:')
    
    const vehicleViolations = violations.filter(v => v.plateNumber === plateNumber)
    
    return c.json({ 
      vehicle: vehicleData || { plateNumber, registered: false },
      violations: vehicleViolations 
    })
  } catch (error) {
    console.log('Error in vehicle lookup:', error)
    return c.json({ error: 'Error in vehicle lookup' }, 500)
  }
})

// EVP requests
app.get('/make-server-9ece9c0c/evp/active', async (c) => {
  try {
    const activeEVP = await kv.getByPrefix('evp:active:')
    return c.json({ activeEVP })
  } catch (error) {
    console.log('Error fetching active EVP:', error)
    return c.json({ error: 'Error fetching active EVP' }, 500)
  }
})

app.post('/make-server-9ece9c0c/evp/activate', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1]
    
    if (accessToken && accessToken !== Deno.env.get('SUPABASE_ANON_KEY')) {
      const { data: { user }, error } = await supabase.auth.getUser(accessToken)
      if (!user?.id) {
        return c.json({ error: 'Unauthorized' }, 401)
      }
    }

    const evpRequest = await c.req.json()
    const id = `evp:active:${Date.now()}`
    
    await kv.set(id, {
      ...evpRequest,
      id,
      activatedAt: new Date().toISOString(),
      status: 'active'
    })

    return c.json({ success: true, id })
  } catch (error) {
    console.log('Error activating EVP:', error)
    return c.json({ error: 'Error activating EVP' }, 500)
  }
})

// System status
app.get('/make-server-9ece9c0c/system/status', async (c) => {
  try {
    const systemStatus = await kv.get('system:status') || {
      devices: { online: 45, offline: 3, total: 48 },
      network: { connectivity: 98.5, latency: 12 },
      lastUpdate: new Date().toISOString()
    }
    
    return c.json({ status: systemStatus })
  } catch (error) {
    console.log('Error fetching system status:', error)
    return c.json({ error: 'Error fetching system status' }, 500)
  }
})

// Initialize sample data
app.post('/make-server-9ece9c0c/init-data', async (c) => {
  try {
    // Sample violations
    const sampleViolations = [
      {
        id: 'violation:1',
        type: 'Red Light Violation',
        plateNumber: 'ABC123',
        location: 'Main St & 1st Ave',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        severity: 'high',
        status: 'confirmed',
        fine: 250
      },
      {
        id: 'violation:2',
        type: 'Speeding',
        plateNumber: 'XYZ789',
        location: 'Highway 101',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        severity: 'medium',
        status: 'under review',
        fine: 150
      }
    ]

    for (const violation of sampleViolations) {
      await kv.set(violation.id, violation)
    }

    // Sample vehicle data
    await kv.set('vehicle:ABC123', {
      plateNumber: 'ABC123',
      owner: 'John Doe',
      model: '2020 Toyota Camry',
      registered: true,
      violations: 2
    })

    await kv.set('vehicle:XYZ789', {
      plateNumber: 'XYZ789',
      owner: 'Jane Smith',
      model: '2019 Honda Civic',
      registered: true,
      violations: 1
    })

    return c.json({ success: true, message: 'Sample data initialized' })
  } catch (error) {
    console.log('Error initializing data:', error)
    return c.json({ error: 'Error initializing data' }, 500)
  }
})

Deno.serve(app.fetch)