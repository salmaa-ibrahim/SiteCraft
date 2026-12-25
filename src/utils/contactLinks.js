/** Normalize a WhatsApp phone number or a WhatsApp URL. */
export function normalizeWhatsAppNumber(value) {
  const raw = String(value ?? '').trim()
  if (!raw) return ''

  // Accept wa.me and api.whatsapp.com links, including links with query strings.
  const fromUrl = raw.match(/(?:wa\.me\/|[?&]phone=)([+\d]+)/i)?.[1]
  let digits = (fromUrl || raw).replace(/\D/g, '')
  if (!digits) return ''

  // Egyptian mobile: 01xxxxxxxxx -> 201xxxxxxxxx.
  if (/^01[0125]\d{8}$/.test(digits)) digits = `2${digits}`
  // Egyptian international mobile: 201xxxxxxxxx.
  if (/^201[0125]\d{8}$/.test(digits)) return digits

  // Accept other international numbers only when they have a plausible E.164 length.
  return digits.length >= 10 && digits.length <= 15 && !digits.startsWith('0') ? digits : ''
}

/** Return the first structurally valid number from the available site settings. */
export function firstValidWhatsAppNumber(...values) {
  for (const value of values) {
    const number = normalizeWhatsAppNumber(value)
    if (number) return number
  }
  return ''
}

export function getWhatsAppHref(value, message = '') {
  const number = normalizeWhatsAppNumber(value)
  if (!number) return ''
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${query}`
}

export function normalizeSocialUrl(value, platform) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  if (/^https?:\/\//i.test(raw)) return raw
  if (platform === 'instagram') {
    const handle = raw.replace(/^@/, '').replace(/^instagram\.com\//i, '').replace(/\/$/, '')
    return `https://www.instagram.com/${handle}/`
  }
  if (platform === 'linkedin') return `https://${raw.replace(/^\/+/, '')}`
  return raw
}
