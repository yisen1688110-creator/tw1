"use client"
import Link from 'next/link'
import { Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'

export default function AdminBlogList() {
  return (
    <Suspense fallback={<main className="w-full py-10"><div className="max-w-6xl mx-auto px-6 text-white">載入中...</div></main>}>
      <Content />
    </Suspense>
  )
}

function Content() {
  const pageSize = 10
  const sp = useSearchParams()
  const page = useMemo(()=> Math.max(1, Number(sp.get('page') || 1)), [sp])
  const [items, setItems] = useState<any[]>([])
  const [totalPages, setTotalPages] = useState(1)

  useEffect(()=>{
    ;(async()=>{
      const r = await fetch('/api/blog', { cache: 'no-store' })
      const all: any[] = r.ok ? await r.json() : []
      const sorted = all.sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      const start = (page-1)*pageSize
      setItems(sorted.slice(start, start+pageSize))
      setTotalPages(Math.max(1, Math.ceil(sorted.length / pageSize)))
    })()
  },[page])
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Blog 文章管理</h1>
        <Link href="/admin/blog/new" className="relative z-50 px-3 py-2 rounded-md bg-techBlue text-white">新增文章</Link>
      </div>
      <div className="rounded-xl overflow-hidden border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/5 sticky top-0">
            <tr>
              <th className="text-left p-3">標題</th>
              <th className="text-left p-3">日期</th>
              <th className="text-left p-3">分類</th>
              <th className="text-left p-3">狀態</th>
              <th className="text-left p-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it => (
              <tr key={it.id} className="border-t border-white/10 hover:bg-white/5">
                <td className="p-3">{it.title}</td>
                <td className="p-3">{new Date(it.createdAt).toLocaleString('zh-TW')}</td>
                <td className="p-3">{it.category}</td>
                <td className="p-3">{it.status}</td>
                <td className="p-3 space-x-2">
                  {it.status !== 'published' && (
                    <button
                      type="button"
                      className="relative z-50 px-2 py-1 rounded-md border border-white/20"
                      onClick={async(e)=>{
                        e.preventDefault(); e.stopPropagation();
                        const base = (it.slug || it.title || '').trim().toLowerCase()
                        let genSlug = base.replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'')
                        if (!genSlug) genSlug = String(it.id)
                        const useSlugRoute = Boolean((it.slug || '').trim())
                        const target = useSlugRoute ? `/api/blog/slug/${encodeURIComponent((it.slug || '').trim())}` : `/api/blog/${it.id}`
                        const r = await fetch(target, {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(useSlugRoute ? { status: 'published' } : { status: 'published', slug: genSlug })
                        })
                        if (r.ok) {
                          setItems(prev => prev.map(x => x.id === it.id ? { ...x, status: 'published', slug: genSlug } : x))
                        }
                      }}
                    >發佈</button>
                  )}
                  <Link href={`/admin/blog/${it.id}`} className="px-2 py-1 rounded-md border border-white/20">編輯</Link>
                  <button
                    type="button"
                    className="relative z-50 px-2 py-1 rounded-md border border-white/20"
                    onClick={async(e)=>{
                      e.preventDefault(); e.stopPropagation();
                      const slug = (it.slug || '').trim()
                      const targetSlug = slug ? `/api/blog/slug/${encodeURIComponent(slug)}` : ''
                      const targetId = `/api/blog/${it.id}`
                      let ok = false
                      if (targetSlug) {
                        const r1 = await fetch(targetSlug, { method: 'DELETE' })
                        ok = r1.ok
                      }
                      if (!ok) {
                        const r2 = await fetch(targetId, { method: 'DELETE' })
                        ok = r2.ok
                      }
                      if (ok) setItems(prev => prev.filter(x => x.id !== it.id))
                    }}
                  >刪除</button>
                </td>
              </tr>
            ))}
            {items.length===0 && (
              <tr><td className="p-3" colSpan={5}>暫無資料</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Link href={`/admin/blog?page=${Math.max(1, page-1)}`} className={`px-3 py-2 rounded-md border ${page===1?'opacity-40 pointer-events-none':'border-white/20'}`}>上一頁</Link>
        <span>第 {page} / {totalPages} 頁</span>
        <Link href={`/admin/blog?page=${Math.min(totalPages, page+1)}`} className={`px-3 py-2 rounded-md border ${page===totalPages?'opacity-40 pointer-events-none':'border-white/20'}`}>下一頁</Link>
      </div>
    </div>
  )
}
