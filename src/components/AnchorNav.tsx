'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const anchors = [
  { href: '#about', label: '關於我' },
  { href: '#expertise', label: '專業' },
  { href: '#timeline', label: '職涯' },
  { href: '#contributions', label: '公職' },
  { href: '#education', label: '學歷' },
  { href: '#philosophy', label: '哲學' },
  { href: '#contact', label: '聯絡' }
]

export default function AnchorNav() {
  const pathname = usePathname()
  if (pathname !== '/') return null
  const [active, setActive] = useState('')
  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY + 120
      for (const a of anchors) {
        const el = document.querySelector(a.href)
        if (el && (el as HTMLElement).offsetTop <= scrollY) {
          setActive(a.href)
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="hidden md:block fixed right-6 top-1/2 -translate-y-1/2 z-30">
      <div className="relative">
        <div className="absolute left-2 top-0 bottom-0 w-px bg-borderBlue" />
        <div className="flex flex-col gap-2 pl-6">
          {anchors.map(a => (
            <a
              key={a.href}
              href={a.href}
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector(a.href)
                if (el) {
                  (el as HTMLElement).scrollIntoView({ behavior: 'smooth' })
                } else {
                  window.location.href = `/${a.href}`
                }
              }}
              className="flex items-center gap-2 text-xs text-gray-300 hover:text-[#3A6EA5]"
            >
              <span className={`inline-block rounded-full ${active===a.href?'w-3 h-3 bg-[#3A6EA5] ring-2 ring-[#3A6EA5]/50':'w-2.5 h-2.5 bg-[#3A6EA5]'}`} />
              <span>{a.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}