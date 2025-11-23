import { NextResponse } from 'next/server'
import { db } from '../../../lib/store'

export async function GET() {
  return NextResponse.json(db.listArticles())
}

export async function POST(req: Request) {
  const body = await req.json()
  const rec = db.createArticle({
    title: body.title || '',
    slug: body.slug || '',
    category: body.category || '',
    coverImage: body.coverImage || '',
    status: body.status === 'published' ? 'published' : 'draft',
    content: body.content || ''
  })
  return NextResponse.json(rec)
}