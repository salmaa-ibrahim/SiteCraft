
import { neon } from '@neondatabase/serverless'

let sql

function getSql() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.')
  }

  sql ||= neon(process.env.DATABASE_URL)
  return sql
}

export async function ensureLeadsTable() {
  const db = getSql()

  await db`
    CREATE TABLE IF NOT EXISTS leads (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      business TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL DEFAULT '',
      interest TEXT NOT NULL DEFAULT 'Business Website',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `
}

export async function createLead(lead) {
  const db = getSql()

  const [row] = await db`
    INSERT INTO leads (name, business, email, whatsapp, interest, message)
    VALUES (
      ${lead.name},
      ${lead.business},
      ${lead.email},
      ${lead.whatsapp},
      ${lead.need},
      ${lead.message}
    )
    RETURNING id, name, business, email, whatsapp, interest, message, status, created_at, updated_at
  `

  return row
}

export async function listLeads() {
  const db = getSql()

  return db`
    SELECT id, name, business, email, whatsapp, interest, message, status, created_at, updated_at
    FROM leads
    ORDER BY created_at DESC
  `
}

export async function updateLead(id, lead) {
  const db = getSql()

  const [row] = await db`
    UPDATE leads
    SET
      name = ${lead.name},
      business = ${lead.business},
      email = ${lead.email},
      whatsapp = ${lead.whatsapp},
      interest = ${lead.interest},
      message = ${lead.message},
      status = ${lead.status},
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING id, name, business, email, whatsapp, interest, message, status, created_at, updated_at
  `

  return row
}

export async function deleteLead(id) {
  const db = getSql()
  await db`DELETE FROM leads WHERE id = ${id}`
}
