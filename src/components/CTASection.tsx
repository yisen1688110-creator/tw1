'use client'
import { motion } from 'framer-motion'

export default function CTASection() {
  return (
    <section id="cta" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative section-card p-8 text-center"
      >
        <div className="section-title">與 Jason Huang 進行策略諮詢</div>
        <div className="mt-3 text-gray-300">以 AI × 量化 × 風控協助您打造穩健財富藍圖</div>
        <div className="mt-5 flex justify-center gap-3">
          <a href="#contact" className="btn-primary">預約顧問</a>
          <a href="#contact" className="btn-secondary">下載介紹</a>
        </div>
      </motion.div>
    </section>
  )
}