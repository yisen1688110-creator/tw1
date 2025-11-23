import Link from 'next/link'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: raw } = await params
  const slug = decodeURIComponent(raw || '').toLowerCase().trim()
  const hdrs = await headers()
  const proto = hdrs.get('x-forwarded-proto') || 'http'
  const host = hdrs.get('host') || 'localhost:1000'
  const base = `${proto}://${host}`
  const listRes = await fetch(`${base}/api/blog`, { cache: 'no-store' })
  const all: any[] = listRes.ok ? await listRes.json() : []
  const post = all.find((a:any)=> (a.slug||'').toLowerCase().trim() === slug)
  if (!post) return <main className="w-full py-14"><div className="max-w-6xl mx-auto px-6 text-white">文章不存在</div></main>
  const published = all.filter(a => a.status === 'published')
  const sorted = published.sort((a,b)=> new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  const i = sorted.findIndex(p => (p.slug||'').toLowerCase().trim() === slug)
  const prev = i > 0 ? sorted[i-1] : null
  const next = i >= 0 && i < sorted.length - 1 ? sorted[i+1] : null
  const recommended = sorted.filter(p => (p.slug||'').toLowerCase().trim() !== slug).slice(0, 3)

  return (
    <main className="w-full">
      <div className="w-full flex justify-center">
        <img src={post.coverImage || '/banner-city.jpg'} alt="" className="max-w-full" />
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white">{post.title}</h1>
      </div>
      <section className="py-10">
        <div className="max-w-3xl mx-auto px-6">
          <article className="bg-white rounded-xl p-4 md:p-6 leading-8 text-financeDeep">
            <div className="text-xs text-gray-500">{post.category} · {new Date(post.createdAt).toLocaleDateString('zh-TW')}</div>
            <div className="prose prose-invert:unset mt-4">
              <Content html={post.content} />
            </div>
          </article>
          <div className="mt-8 flex items-center justify-between">
            <Link href={prev ? `/blog/${prev.slug}` : '/blog'} className="text-white/80 hover:text-white">← 上一篇</Link>
            <Link href={next ? `/blog/${next.slug}` : '/blog'} className="text-white/80 hover:text-white">下一篇 →</Link>
          </div>
          <div className="mt-10">
            <div className="text-white font-semibold mb-4">推薦文章</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommended.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="block rounded-xl overflow-hidden bg-white/95 shadow-sm hover:brightness-105 hover:shadow-lg">
                  <div className="h-24 bg-cover bg-center" style={{ backgroundImage: `url(${p.coverImage || '/banner-city.jpg'})` }} />
                  <div className="p-3">
                    <div className="text-xs text-gray-500">{p.category}</div>
                    <div className="mt-1 text-sm font-semibold text-financeDeep line-clamp-2">{p.title}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Content({ html }: { html: string }) {
  return (
    <div
      className="[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-4 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mt-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mt-3 [&_blockquote]:mt-4 [&_blockquote]:border-l-4 [&_blockquote]:pl-4 [&_blockquote]:text-gray-600"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}