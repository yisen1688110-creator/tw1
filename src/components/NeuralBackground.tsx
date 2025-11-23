'use client'
import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

export default function NeuralBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const dots = useMemo(() => Array.from({ length: 15 }).map(() => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 4 + Math.random() * 6
  })), [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side,rgba(140,84,255,0.7),#1A103D)' }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.85, 0.6] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side,rgba(75,93,255,0.7),#1A103D)' }}
        animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ repeat: Infinity, duration: 10 }}
      />
      {mounted && (
        <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8C54FF" />
              <stop offset="1" stopColor="#4B5DFF" />
            </linearGradient>
          </defs>
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.line
              key={i}
              x1={Math.random() * 100 + '%'}
              y1={Math.random() * 100 + '%'}
              x2={Math.random() * 100 + '%'}
              y2={Math.random() * 100 + '%'}
              stroke="url(#g)"
              strokeWidth="0.5"
              initial={{ opacity: 0.1 }}
              animate={{ opacity: [0.1, 0.35, 0.1] }}
              transition={{ repeat: Infinity, duration: 8 + i * 0.1 }}
            />
          ))}
        </svg>
      )}
      {mounted && dots.map((d, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{ left: d.left + '%', top: d.top + '%', width: d.size, height: d.size, background: 'radial-gradient(circle,rgba(140,84,255,0.8),#1A103D)' }}
          animate={{ opacity: [0.15, 0.4, 0.15], y: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 6 + i * 0.2 }}
        />
      ))}
    </div>
  )
}