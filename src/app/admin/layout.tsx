import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0A1523] text-white">
      <div className="grid grid-cols-[220px_1fr]">
        <aside className="h-screen sticky top-0 p-6 border-r border-white/10">
          <div className="text-lg font-bold mb-6">Admin</div>
          <nav className="space-y-2">
            <Link href="/admin/blog" className="block px-3 py-2 rounded-md hover:bg-white/10">Blog 文章管理</Link>
            <Link href="/admin/messages" className="block px-3 py-2 rounded-md hover:bg-white/10">聯絡方式提交資料</Link>
          </nav>
        </aside>
        <main className="relative z-40 p-6 pt-20">
          {children}
        </main>
      </div>
    </div>
  )
}