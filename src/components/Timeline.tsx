'use client'
import { profile } from '../content/profile'
import Section from './Section'

function deriveTimeline() {
  const items: { years: string; org: string; role: string; contribution: string }[] = []
  items.push({ years: '1994–2002', org: '華爾街投資銀行/研究部（占位）', role: '量化研究員/資深分析師（占位）', contribution: '參與早期演算法交易架構與風險模型（占位）' })
  items.push({ years: '2003–2012', org: '國際私募基金（占位）', role: '資產管理顧問（占位）', contribution: '全球資產配置與對沖策略（占位）' })
  items.push({ years: '2018–2022', org: '行政院 / 國發會（占位）', role: '外部顧問', contribution: 'AI 金融監理沙盒與弱勢支援模型（占位）' })
  items.push({ years: '2023–Now', org: 'Renaissance Technologies（占位）', role: '亞洲市場風控首席顧問', contribution: '風險管理框架與量化資訊制度（占位）' })
  return items
}

function renderWithHighlight(text: string) {
  const parts = text.split(/(AI|量化|風險|風控|對沖|模型)/g)
  return (
    <>
      {parts.map((p, i) => {
        if (p === 'AI') return <span key={i} style={{ color: '#4B8CFF' }} className="font-semibold">{p}</span>
        if (p === '量化') return <span key={i} style={{ color: '#8C54FF' }} className="font-semibold">{p}</span>
        if (p === '風險' || p === '風控') return <span key={i} style={{ color: '#FFAA44' }} className="font-semibold">{p}</span>
        if (p === '對沖' || p === '模型') return <span key={i} className="text-techBlue font-semibold">{p}</span>
        return <span key={i}>{p}</span>
      })}
    </>
  )
}

export default function Timeline() {
  const items = deriveTimeline()
  return (
    <Section id="timeline" title="職業歷程" backgroundImage="/bg-experience.png">
      <div className="overflow-hidden rounded-xl">
        {items.map((it, i) => (
          <div key={i} className="grid grid-cols-1 md:grid-cols-[90px_minmax(0,1fr)] items-stretch">
            <div className="px-4 py-4 md:px-6 md:py-5 text-sm font-semibold text-techBlue">{it.years}</div>
            <div className="border-l border-borderBlue/50">
              <div className="section-card p-4 md:p-5 space-y-2" style={{ backgroundImage: "linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%)" }}>
                <div className="text-sm text-white leading-relaxed">{renderWithHighlight(it.org)}<br /><span className="text-xs text-gray-300 leading-relaxed">{renderWithHighlight(it.role)}</span></div>
                <div className="text-sm text-gray-300 leading-relaxed">{renderWithHighlight(it.contribution)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}