
import { createLead, deleteLead, ensureLeadsTable, listLeads, updateLead } from './_lib/db.js'
import { createAdminToken, requireAdmin } from './_lib/auth.js'

function json(res, status, body) {
  res.status(status).setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

function methodNotAllowed(res) {
  res.setHeader('Allow', 'GET, POST, PUT, DELETE')
  return json(res, 405, { error: 'Method not allowed.' })
}

function getPath(req) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  return url.pathname.replace(/\/+$/, '') || '/'
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body

  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => { raw += chunk })
    req.on('end', () => {
      if (!raw) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(new Error('Invalid JSON body.'))
      }
    })
    req.on('error', reject)
  })
}

function validateLead(input) {
  const lead = {
    name: String(input.name || '').trim(),
    business: String(input.business || '').trim(),
    email: String(input.email || '').trim(),
    whatsapp: String(input.whatsapp || '').trim(),
    need: String(input.need || 'Business Website').trim(),
    message: String(input.message || '').trim(),
  }

  if (!lead.name || !lead.email || !lead.message) {
    const error = new Error('Name, email and message are required.')
    error.status = 400
    throw error
  }

  return lead
}

function normalizeLead(row) {
  return {
    ...row,
    id: Number(row.id),
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}

export default async function handler(req, res) {
  try {
    const path = getPath(req)

    if (path === '/api/auth/login') {
      if (req.method !== 'POST') return methodNotAllowed(res)

      const body = await readBody(req)
      const email = String(body.email || '').trim().toLowerCase()
      const password = String(body.password || '')

      const adminEmail = String(process.env.ADMIN_EMAIL || '').trim().toLowerCase()
      const adminPassword = String(process.env.ADMIN_PASSWORD || '')

      if (!adminEmail || !adminPassword || email !== adminEmail || password !== adminPassword) {
        return json(res, 401, { error: 'Incorrect admin email or password.' })
      }

      return json(res, 200, {
        ok: true,
        session: { email: adminEmail, name: 'Salma', role: 'admin' },
        token: createAdminToken(adminEmail),
      })
    }

    if (!path.startsWith('/api/leads')) {
      return json(res, 404, { error: 'Not found.' })
    }

    if (req.method === 'POST' && path === '/api/leads') {
      const lead = validateLead(await readBody(req))
      await ensureLeadsTable()

      const saved = normalizeLead(await createLead(lead))

      return json(res, 201, { ok: true, lead: saved })
    }

    requireAdmin(req)
    await ensureLeadsTable()

    if (req.method === 'GET' && path === '/api/leads') {
      const rows = await listLeads()
      return json(res, 200, { leads: rows.map(normalizeLead) })
    }

    const match = path.match(/^\/api\/leads\/(\d+)$/)
    if (!match) return json(res, 404, { error: 'Lead not found.' })

    const id = Number(match[1])

    if (req.method === 'PUT') {
      const body = await readBody(req)
      const updated = await updateLead(id, {
        name: String(body.name || '').trim(),
        business: String(body.business || '').trim(),
        email: String(body.email || '').trim(),
        whatsapp: String(body.whatsapp || '').trim(),
        interest: String(body.interest || 'Business Website').trim(),
        message: String(body.message || '').trim(),
        status: String(body.status || 'New').trim(),
      })

      if (!updated) return json(res, 404, { error: 'Lead not found.' })
      return json(res, 200, { ok: true, lead: normalizeLead(updated) })
    }

    if (req.method === 'DELETE') {
      await deleteLead(id)
      return json(res, 200, { ok: true })
    }

    return methodNotAllowed(res)
  } catch (error) {
    console.error(error)
    return json(res, error.status || 500, { error: error.message || 'Server error.' })
  }
}
