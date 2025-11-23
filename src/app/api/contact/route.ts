import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../lib/store'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const ip = (req as any).headers.get('x-forwarded-for') || '0.0.0.0'
  const rec = db.addMessage({ name: body.name || '', email: body.email || '', message: body.message || '', ip })
  return NextResponse.json(rec)
}