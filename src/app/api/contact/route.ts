import { NextResponse } from 'next/server'
import { clean, isHttps, validateContact } from '@/lib/validate'

const DEFAULT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyvXZSIu3kYu4YLDixDwmU9A9zaS7olN2rqOgU9Q1m0zjfOVOe5WNk72EPPu2uFOkc/exec'

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const values = {
    name: typeof body.name === 'string' ? body.name : '',
    email: typeof body.email === 'string' ? body.email : '',
    subject: typeof body.subject === 'string' ? body.subject : '',
    message: typeof body.message === 'string' ? body.message : '',
  }

  const errors = validateContact(values)
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: 'Validation failed.', errors }, { status: 400 })
  }

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim() || DEFAULT_WEBHOOK_URL
  if (!isHttps(webhookUrl)) {
    return NextResponse.json({ error: 'unconfigured' }, { status: 503 })
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        name: clean(values.name),
        email: values.email.trim(),
        subject: clean(values.subject),
        message: values.message.replace(/[<>]/g, '').trim(),
      }),
      redirect: 'follow',
    })

    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream webhook error.' }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Failed to reach Google Sheets webhook.' }, { status: 502 })
  }
}
