'use client'
import { motion } from 'framer-motion'

const stats = [
  { num: '30+', label: '年金融與投資實務經驗' },
  { num: '10+', label: '政府與產業 AI 金融專案參與' },
  { num: '4', label: '大資本市場覆蓋（台、亞、美、歐）' },
  { num: '3', label: '核心領域：AI量化/資產配置/風險管理' }
]

export default function Stats() {
  return (
    <section id="stats" className="relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-card"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((s, i) => (
              <div key={i} className="stats-card flex items-center gap-3">
                <div className="text-2xl md:text-3xl font-extrabold text-white">{s.num}</div>
                <div className="text-sm text-financeMuted">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}