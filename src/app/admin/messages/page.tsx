"use client"
import Link from 'next/link'
import { Suspense, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'

export default function AdminMessages() {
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
      const r = await fetch('/api/messages', { cache: 'no-store' })
      const all: any[] = r.ok ? await r.json() : []
      const sorted = all.sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      const start = (page-1)*pageSize
      setItems(sorted.slice(start, start+pageSize))
      setTotalPages(Math.max(1, Math.ceil(sorted.length / pageSize)))
    })()
  },[page])
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">聯絡方式提交資料</h1>
      <div className="rounded-xl overflow-hidden border border-white/10">
        <table className="w-full text-sm">
          <thead className="bg-white/5 sticky top-0">
            <tr>
              <th className="text-left p-3">姓名</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">摘要</th>
              <th className="text-left p-3">提交時間</th>
              <th className="text-left p-3">操作</th>
            </tr>
          </thead>
          <tbody>
            {items.map(it => (
              <tr key={it.id} className="border-t border-white/10 hover:bg-white/5">
                <td className="p-3">{it.name}</td>
                <td className="p-3">{it.email}</td>
                <td className="p-3">{it.message.slice(0, 40)}</td>
                <td className="p-3">{new Date(it.createdAt).toLocaleString('zh-TW')}</td>
                <td className="p-3 space-x-2">
                  <Link href={`/admin/messages/${it.id}`} className="px-2 py-1 rounded-md border border-white/20">查看</Link>
                  <button
                    onClick={async()=>{
                      await fetch(`/api/messages?id=${encodeURIComponent(String(it.id))}`, { method: 'DELETE' })
                      location.reload()
                    }}
                    className="px-2 py-1 rounded-md border border-white/20"
                  >刪除</button>
                </td>
              </tr>
            ))}
            {items.length===0 && (<tr><td className="p-3" colSpan={5}>暫無資料</td></tr>)}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Link href={`/admin/messages?page=${Math.max(1, page-1)}`} className={`px-3 py-2 rounded-md border ${page===1?'opacity-40 pointer-events-none':'border-white/20'}`}>上一頁</Link>
        <span>第 {page} / {totalPages} 頁</span>
        <Link href={`/admin/messages?page=${Math.min(totalPages, page+1)}`} className={`px-3 py-2 rounded-md border ${page===totalPages?'opacity-40 pointer-events-none':'border-white/20'}`}>下一頁</Link>
      </div>
    </div>
  )
}
