'use client'
import { useEffect, useState } from 'react'

export default function HeroBanner({ src }: { src: string }) {
  const [useFallback, setUseFallback] = useState(false)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    function onScroll() {
      setOffset(window.scrollY * 0.08)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url('${useFallback ? '/placeholder-banner.svg' : src}')`, filter: 'brightness(0.32)', transform: `translateY(${offset}px)` }}
      onError={() => setUseFallback(true) as any}
    />
  )
}