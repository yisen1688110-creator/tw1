'use client'
import { useState } from 'react'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) })
    if (res.ok) window.location.href = '/admin'
    else setError('密碼錯誤')
  }

  return (
    <main className="w-full py-16">
      <div className="max-w-sm mx-auto bg-white/90 rounded-xl p-6 text-financeDeep">
        <div className="text-xl font-bold mb-4">Admin 登入</div>
        <form onSubmit={submit} className="space-y-4">
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-3 rounded-md border" placeholder="密碼" />
          <button className="px-4 py-2 rounded-md bg-techBlue text-white">登入</button>
          {error && <div className="text-red-600 text-sm">{error}</div>}
        </form>
      </div>
    </main>
  )
}