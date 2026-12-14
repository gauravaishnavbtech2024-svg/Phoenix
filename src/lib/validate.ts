export const clean = (s: string) =>
  s
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

export function validateContact(v: ContactValues) {
  const e: Partial<Record<keyof ContactValues, string>> = {}
  const n = clean(v.name)
  const m = v.message.replace(/[<>]/g, '').trim()
  if (n.length < 2 || n.length > 80) e.name = 'Enter your name (2–80 characters).'
  if (v.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) {
    e.email = 'Enter a valid email address.'
  }
  const s = clean(v.subject)
  if (s.length < 3 || s.length > 120) e.subject = 'Subject must be 3–120 characters.'
  if (m.length < 10 || m.length > 2000) e.message = 'Message must be 10–2000 characters.'
  return e
}

export const isHttps = (u: string | null): u is string => {
  try {
    return !!u && new URL(u).protocol === 'https:'
  } catch {
    return false
  }
}
