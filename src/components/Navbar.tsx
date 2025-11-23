'use client'
import { useEffect, useState } from 'react'

const links = [
  { href: '#', label: '首頁' },
  { href: '#about', label: '關於我' },
  { href: '#expertise', label: '專業領域' },
  { href: '#contributions', label: '公職貢獻' },
  { href: '#education', label: '學歷背景' },
  { href: '#philosophy', label: '哲學' },
  { href: '#contact', label: '聯絡方式' },
  { href: '/blog', label: 'Blog' }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function onNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith('#')) return
    e.preventDefault()
    const id = href === '#' ? 'top' : href.substring(1)
    const el = id === 'top' ? document.body : document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = `/${href}`
    }
  }

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-colors ${scrolled ? 'bg-finance/90 backdrop-blur-md border-b border-techBlue/30' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
        <div className="text-white font-semibold tracking-wide">Jason Huang</div>
        <nav className="hidden md:flex items-center gap-4">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => onNavClick(e, l.href)}
              className="text-white/80 hover:text-techBlue px-3 py-2 rounded-full border border-techBlue/30 bg-transparent hover:bg-white/5 transition"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}