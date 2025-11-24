import Section from './Section'
import { profile } from '../content/profile'

function Icon({ type }: { type: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" className="text-white">
      {type === 'AI 驅動量化投資' && <rect x="4" y="4" width="20" height="20" rx="6" stroke="#ffffff" strokeWidth="2" fill="none" />}
      {type === '全球資產配置' && <circle cx="14" cy="14" r="9" stroke="#ffffff" strokeWidth="2" fill="none" />}
      {type === '風險管理與對沖策略' && <path d="M14 5l8 4v6c0 6-5 10-8 13-3-3-8-7-8-13V9l8-4z" fill="none" stroke="#ffffff" strokeWidth="2"/>}
      {type === '公益金融制度設計' && <path d="M6 8h16v12H6z" stroke="#ffffff" strokeWidth="2" fill="none"/>}
      {type === '數據驅動的市場預測模型' && <path d="M6 18l4-3 3 2 4-5 5 6" stroke="#ffffff" strokeWidth="2" fill="none"/>}
    </svg>
  )
}

export default function Expertise() {
  const descriptions: Record<string, string> = {
    'AI 驅動量化投資': '運用先進 AI 模型分析市場訊號，自動產生高效投資策略，協助客戶在波動市場中保持穩定增長。',
    '風險管理與對沖策略': '透過即時風險評估、情境測試與預警系統，打造全方位的資產防護機制，降低潛在損失。',
    '風險管理與避險方案': '透過即時風險評估、情境測試與預警系統，打造全方位的資產防護機制，降低潛在損失。',
    '數據驅動的市場預測模型': '整合多源大數據與機器學習技術，精準預測市場趨勢，提升決策效率與策略勝率。',
    '全球資產配置': '以國際視野與量化邏輯，制定跨市場、跨資產的配置方案，強化投資組合的收益與韌性。',
    '公益金融制度設計': '協助機構打造透明、公正且可延展的公益金融架構，促進資金有效流動與社會正向影響。'
  }
  return (
    <Section id="expertise" title="專業領域">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {profile.expertise.map((item: string, i: number) => (
          <div key={i} className="section-card border border-borderBlue p-4 md:p-5 flex items-center gap-3">
            <Icon type={item} />
            <div className="space-y-1">
              <div className="text-sm md:text-base font-semibold text-white leading-relaxed">{item}</div>
              <div className="text-xs md:text-sm text-gray-300 leading-relaxed">{descriptions[item] || '專業領域重點說明'}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
