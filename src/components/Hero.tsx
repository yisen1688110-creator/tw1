'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../content/profile'
import HeroBanner from './HeroBanner'

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden rounded-3xl mb-12 min-h-[60vh]"
    >
      <HeroBanner src="/banner-city.jpg" />
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.35)' }} />
      <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center px-8 md:px-16 py-12 md:py-16">
        <div className="order-2 md:order-1 px-4 md:-translate-y-3">
          <motion.h1
            className="text-4xl md:text-5xl font-bold tracking-wide text-white"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
          >
            {profile.name}
          </motion.h1>
          <div className="section-underline" />
          <div className="h-[2px] w-10 mt-2 bg-borderBlue rounded-full" />
          <motion.p
            className="mt-2 md:mt-4 text-lg md:text-xl text-gray-300 max-w-3xl"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.1, ease: 'easeOut' }}
          >
            {profile.subtitle}
          </motion.p>
          <motion.p
            className="mt-3 text-base text-gray-300 leading-relaxed"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.2, ease: 'easeOut' }}
          >
            以 AI 重塑金融智慧 × 以秩序守護財富未來
          </motion.p>
          <div className="mt-6 flex flex-wrap gap-3 md:gap-3 md:justify-start justify-center">
            <a href="#contact" className="btn-primary">預約顧問</a>
            <a href="#contact" className="btn-secondary">下載介紹</a>
          </div>
        </div>
        <div className="order-1 md:order-2 h-[36vh] md:h-[55vh] flex items-center justify-center">
          <div className="p-[1px] rounded-[18px]" style={{ background: 'linear-gradient(180deg, rgba(58,110,165,0.10), rgba(58,110,165,0.06))' }}>
            <AvatarBox />
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function AvatarBox() {
  const [src, setSrc] = useState('/avatar.png')
  const [fallback, setFallback] = useState(false)
  if (fallback) {
    return <div className="h-52 w-52 md:h-64 md:w-64 rounded-[18px] bg-cardBlue/10 border border-[#3A6EA5]" />
  }
  return (
    <img
      src={src}
      alt="Portrait"
      className="h-52 w-52 md:h-64 md:w-64 rounded-[18px] object-cover border border-[#3A6EA5] bg-cardBlue/10"
      onError={() => {
        if (src === '/avatar.png') {
          setSrc('/avatar.jpg')
        } else {
          setFallback(true)
        }
      }}
    />
  )
}