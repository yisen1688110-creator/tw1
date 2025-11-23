import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../../../lib/store'

export async function GET(_req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params
  const it = db.getBySlug(slug)
  if (!it) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json(it)
}

export async function DELETE(_req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params
  const ok = db.deleteArticle(slug)
  return NextResponse.json({ ok })
}

export async function PUT(req: NextRequest, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params
  const patch = await req.json()
  const it = db.updateBySlug(slug, patch)
  if (!it) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json(it)
}