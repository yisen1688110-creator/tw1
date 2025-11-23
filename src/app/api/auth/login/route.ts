import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { password } = await req.json()
  const ok = password && password === (process.env.ADMIN_PASSWORD || 'admin')
  if (!ok) return NextResponse.json({ ok: false }, { status: 401 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set('admin_session', '1', { httpOnly: true, sameSite: 'lax', path: '/' })
  return res
}