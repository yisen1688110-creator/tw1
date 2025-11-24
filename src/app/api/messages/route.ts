import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../lib/store'

export async function GET() {
  return NextResponse.json(db.messages)
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')
  if (!id) return NextResponse.json({ ok: false, error: 'missing_id' }, { status: 400 })
  const ok = db.deleteMessage(String(id))
  return NextResponse.json({ ok })
}
