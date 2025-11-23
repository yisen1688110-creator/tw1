'use client'
import { useEffect, useState } from 'react'

export default function AdminBlogEdit({ params }: { params: { id: string } }) {
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [category, setCategory] = useState('投研筆記')
  const [status, setStatus] = useState<'draft'|'published'>('draft')
  const [content, setContent] = useState('')
  const [coverFile, setCoverFile] = useState<File|null>(null)
  const [coverImage, setCoverImage] = useState('')

  useEffect(()=>{
    ;(async()=>{
      const r = await fetch(`/api/blog/${params.id}`)
      if (r.ok) {
        const p = await r.json()
        setTitle(p.title); setSlug(p.slug); setCategory(p.category); setStatus(p.status); setContent(p.content); setCoverImage(p.coverImage || '')
      }
    })()
  },[params.id])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    let path = coverImage
    if (coverFile) {
      const fd = new FormData()
      fd.append('file', coverFile)
      const r = await fetch('/api/upload/blog', { method: 'POST', body: fd })
      const j = await r.json(); path = j.path
    }
    const res = await fetch(`/api/blog/${params.id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ title, slug, category, status, content, coverImage: path }) })
    if (res.ok) window.location.href = '/admin/blog'
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">編輯文章</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full p-3 rounded-md border border-white/20 bg-white/10" placeholder="標題" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="w-full p-3 rounded-md border border-white/20 bg-white/10" placeholder="slug" value={slug} onChange={e=>setSlug(e.target.value)} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select className="p-3 rounded-md border border-white/20 bg_white/10" value={category} onChange={e=>setCategory(e.target.value)}>
            <option>投研筆記</option>
            <option>資產配置</option>
            <option>公益金融</option>
            <option>市場模型</option>
          </select>
          <select className="p-3 rounded-md border border-white/20 bg_white/10" value={status} onChange={e=>setStatus(e.target.value as any)}>
            <option value="draft">draft</option>
            <option value="published">published</option>
          </select>
          <input type="file" accept="image/*" onChange={e=>setCoverFile(e.target.files?.[0]||null)} className="p-2 rounded-md border border-white/20" />
        </div>
        {coverImage && <div className="text-sm">目前封面：{coverImage}</div>}
        <textarea className="w-full min-h-[220px] p-3 rounded-md border border-white/20 bg-white/10" placeholder="內容（支援HTML）" value={content} onChange={e=>setContent(e.target.value)} />
        <button className="px-4 py-2 rounded-md bg-techBlue text-white">儲存</button>
      </form>
    </div>
  )
}