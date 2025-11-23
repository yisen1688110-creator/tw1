"use client"
import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SectionProps {
  id?: string
  title?: string
  children: ReactNode
  backgroundImage?: string
}

export default function Section({ id, title, children, backgroundImage }: SectionProps) {
  return (
    <section
      id={id}
      className="relative w-full py-24"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {backgroundImage && <div className="absolute inset-0 bg-black/40" />}
      <div className="relative max-w-6xl mx-auto px-6">
        {title && (
          <h2 className="text-2xl font-bold mb-6 text-white">
            {title}
            <div className="mt-2 w-12 border-b-2 border-blue-400"></div>
          </h2>
        )}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm md:text-base leading-relaxed"
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}