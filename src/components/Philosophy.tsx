'use client'
import Section from './Section'
import { profile } from '../content/profile'
import { motion } from 'framer-motion'

export default function Philosophy() {
  return (
    <Section id="philosophy" title="人工智慧觀點與投資哲學" backgroundImage="/bg-philosophy.png">
      <div className="space-y-4">
        {profile.philosophy.map((p: string, i: number) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="section-card p-6 md:p-8 relative"
          >
            <div className="absolute -top-5 left-6 text-4xl text-techBlue/60">“</div>
            <p className="text-lg md:text-xl font-semibold text-iceSilver">{p}</p>
            <p className="mt-4 text-sm text-gray-300">投研觀點補充說明（占位）：秩序、紀律與數據交織的風控與投資框架。</p>
            <ul className="mt-4 space-y-2 text-sm text-financeMuted">
              <li>• 說明這套投資哲學如何體現在實際風險管理中（占位）。</li>
              <li>• 說明如何結合 AI / 量化與傳統金融判斷。</li>
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}