import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../lib/store'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const ip = (req as any).headers.get('x-forwarded-for') || '0.0.0.0'
  const name = String(body?.name || '').trim()
  const email = String(body?.email || '').trim()
  const message = String(body?.message || '').trim()
  if (!name || !email || !message) return NextResponse.json({ error: 'invalid_input' }, { status: 400 })
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (!emailOk) return NextResponse.json({ error: 'invalid_email' }, { status: 400 })
  const rec = db.addMessage({ name, email, message, ip })
  return NextResponse.json(rec)
}
