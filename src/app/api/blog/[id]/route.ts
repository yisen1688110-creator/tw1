import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../../lib/store'

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const it = db.listArticles().find(b => String(b.id) === String(id))
  if (!it) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json(it)
}

export async function PUT(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const patch = await req.json()
  const it = db.updateArticle(id, patch)
  if (!it) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json(it)
}

export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params
  const ok = db.deleteArticle(id)
  return NextResponse.json({ ok })
}