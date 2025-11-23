import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

export async function POST(req: Request) {
  const data = await req.formData()
  const file = data.get('file') as File | null
  if (!file) return NextResponse.json({ error: 'no_file' }, { status: 400 })
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  const dir = path.join(process.cwd(), 'public', 'uploads', 'blog')
  await fs.mkdir(dir, { recursive: true })
  const name = Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9._-]/g, '')
  const dest = path.join(dir, name)
  await fs.writeFile(dest, buffer)
  return NextResponse.json({ path: '/uploads/blog/' + name })
}