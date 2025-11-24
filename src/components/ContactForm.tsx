'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const disabled = status === 'loading' || !name.trim() || !email.trim() || !message.trim()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) { setStatus('error'); return }
    setStatus('loading')
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message })
    })
    if (res.ok) setStatus('done')
    else setStatus('error')
  }

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="p-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#8C54FF]" placeholder="姓名" value={name} onChange={e => setName(e.target.value)} required />
        <input className="p-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#4B5DFF]" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      </div>
      <textarea className="w-full p-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#8C54FF]" rows={5} placeholder="訊息" value={message} onChange={e => setMessage(e.target.value)} required />
      <button type="submit" className="btn-primary" disabled={disabled}>
        {status === 'loading' ? '送出中' : '送出'}
      </button>
      {status === 'done' && <p className="text-green-400">已送出</p>}
      {status === 'error' && <p className="text-red-400">請完整填寫</p>}
    </motion.form>
  )
}
