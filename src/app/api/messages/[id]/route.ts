import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../../lib/store'

export async function GET(_req: NextRequest, { params }: { params: any }) {
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id
  const it = db.messages.find((m => String(m.id) === String(id)))
  if (!it) return NextResponse.json({ error: 'not_found', id }, { status: 404 })
  return NextResponse.json(it)
}

export async function DELETE(_req: NextRequest, { params }: { params: any }) {
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id
  const ok = db.deleteMessage(String(id))
  return NextResponse.json({ ok })
}
