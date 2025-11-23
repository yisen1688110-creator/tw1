import Link from 'next/link'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function BlogList({ searchParams }: { searchParams: { page?: string } }) {
  const pageSize = 6
  const page = Math.max(1, Number(searchParams?.page || 1))
  const hdrs = await headers()
  const proto = hdrs.get('x-forwarded-proto') || 'http'
  const host = hdrs.get('host') || 'localhost:1000'
  const base = `${proto}://${host}`
  const res = await fetch(`${base}/api/blog`, { cache: 'no-store' })
  const all: any[] = res.ok ? await res.json() : []
  const published = all.filter(a => a.status === 'published')
  const sorted = published.sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  const start = (page - 1) * pageSize
  const items = sorted.slice(start, start + pageSize)
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))

  return (
    <main className="w-full py-10">
      <section className="relative" id="blog">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">Blog</h1>
          {items.length === 0 ? (
            <div className="rounded-xl bg-white/90 text-financeDeep p-6">暫無文章</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {items.map(p => (
                  <Link key={p.id} href={`/blog/${p.slug}`} className="group block">
                    <div className="overflow-hidden rounded-xl bg-white/95 shadow-sm transition hover:brightness-105 hover:shadow-lg">
                      <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${p.coverImage || '/banner-city.jpg'})` }} />
                      <div className="p-4 h-[150px] md:h-[160px] overflow-hidden">
                        <div className="text-xs text-gray-500">{p.category} · {new Date(p.createdAt).toLocaleDateString('zh-TW')}</div>
                        <div className="mt-1 text-lg font-semibold text-financeDeep line-clamp-2">{p.title}</div>
                        <div className="mt-2 text-sm text-gray-700 line-clamp-3">{(p.content||'').replace(/<[^>]+>/g,'').slice(0,100)}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-8 flex items-center justify-center gap-3">
                <Link href={`/blog?page=${Math.max(1, page-1)}`} className={`px-3 py-2 rounded-md border ${page===1?'opacity-40 pointer-events-none':'border-borderBlue text-white hover:bg-white/10'}`}>上一頁</Link>
                <span className="text-white/70 text-sm">第 {page} / {totalPages} 頁</span>
                <Link href={`/blog?page=${Math.min(totalPages, page+1)}`} className={`px-3 py-2 rounded-md border ${page===totalPages?'opacity-40 pointer-events-none':'border-borderBlue text-white hover:bg-white/10'}`}>下一頁</Link>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  )
}