'use client'
import { motion } from 'framer-motion'

const pillars = [
  { title: '秩序護航', desc: '以制度與紀律守護資本流向', icon: 'shield' },
  { title: '風險控管', desc: '量化風險模型實施動態對沖', icon: 'risk' },
  { title: '智慧增益', desc: 'AI 強化研判，提高決策效率', icon: 'ai' }
]

function Icon({ type }: { type: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 40 40">
      {type === 'shield' && <path d="M20 4l12 6v8c0 8-7 14-12 18-5-4-12-10-12-18V10l12-6z" fill="none" stroke="#3A6EA5" strokeWidth="1.5"/>}
      {type === 'risk' && <circle cx="20" cy="20" r="14" stroke="#3A6EA5" strokeWidth="1.5" fill="none"/>}
      {type === 'ai' && <rect x="8" y="8" width="24" height="24" stroke="#3A6EA5" strokeWidth="1.5" fill="none" rx="6"/>}
    </svg>
  )
}

export default function ValuePillars() {
  return (
    <section id="pillars" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-card p-8"
      >
        <h2 className="section-title mb-4 md:mb-6">價值主張三大支柱</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {pillars.map((p, i) => (
            <div key={i} className="section-card border border-borderBlue p-4 md:p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#4B8CFF]">
              <div className="mb-2"><Icon type={p.icon} /></div>
              <div className="text-lg font-semibold tracking-wide text-white">{p.title}</div>
              <div className="mt-1 text-sm text-gray-300">{p.desc}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}