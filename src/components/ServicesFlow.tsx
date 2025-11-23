'use client'
import { motion } from 'framer-motion'

const steps = [
  { title: '初步諮詢與需求理解' },
  { title: '資料蒐集與AI風險診斷' },
  { title: '量化模型建構與情境模擬' },
  { title: '資產配置與風險管理方案' },
  { title: '長期追蹤與定期檢視（選配）' }
]

export default function ServicesFlow() {
  return (
    <section id="flow" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-card p-8 shadow-none"
      >
        <h2 className="section-title mb-5">服務架構與合作流程</h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 md:gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="section-card border border-borderBlue p-4 md:p-5 text-sm md:text-base"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white" />
                <div className="text-white">{s.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}