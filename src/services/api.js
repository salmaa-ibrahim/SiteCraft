// Mock API layer. Replace each function body with a fetch() to your backend.
// Base URL comes from the environment, never hardcoded.
const API_URL = import.meta.env.VITE_API_URL || ''

export async function submitLead(lead) {
  // Later: await fetch(`${API_URL}/leads`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(lead) })
  // or send through EmailJS here.
  await new Promise((r) => setTimeout(r, 600))
  if (import.meta.env.DEV) console.info('Lead submitted (mock, not sent anywhere):', lead, API_URL)
  return { ok: true }
}
