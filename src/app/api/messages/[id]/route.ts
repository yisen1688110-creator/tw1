import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../../lib/store'

export async function GET(_req: NextRequest, { params }: { params: any }) {
  const it = db.messages.find(m => m.id === params.id)
  if (!it) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json(it)
}

export async function DELETE(_req: NextRequest, { params }: { params: any }) {
  const i = db.messages.findIndex(m => m.id === params.id)
  if (i === -1) return NextResponse.json({ ok: false })
  db.messages.splice(i, 1)
  return NextResponse.json({ ok: true })
}