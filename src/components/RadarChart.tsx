'use client'
import { useMemo } from 'react'

export default function RadarChart() {
  const labels = ['AI量化', '資產配置', '風險管理', '公益金融', '市場模型']
  const values = [0.95, 0.9, 0.92, 0.85, 0.9]
  const cx = 180, cy = 180, r = 160
  const coords = useMemo(() => values.map((v, i) => {
    const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2
    const x = cx + Math.cos(angle) * r * v
    const y = cy + Math.sin(angle) * r * v
    return { x, y }
  }), [])
  const points = coords.map(p => `${p.x},${p.y}`).join(' ')

  const spokes = useMemo(() => {
    return labels.map((_, i) => {
      const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2
      const x = cx + Math.cos(angle) * r
      const y = cy + Math.sin(angle) * r
      return { x, y }
    })
  }, [])

  return (
    <div className="w-full overflow-x-auto">
      <svg width="360" height="360" className="mx-auto">
        <defs>
          <linearGradient id="radarGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3A6EA5" />
            <stop offset="1" stopColor="#4B5DFF" />
          </linearGradient>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3A6EA5" strokeOpacity="0.5" />
        {spokes.map((s, i) => (
        <line key={i} x1={cx} y1={cy} x2={s.x} y2={s.y} stroke="#3A6EA5" strokeOpacity="0.7" />
        ))}
        <polygon points={points} fill="url(#radarGradient)" fillOpacity="0.18" stroke="url(#radarGradient)" strokeWidth="2" />
        {coords.map((p, i) => (
          <>
            <circle key={`pt-${i}`} cx={p.x} cy={p.y} r="4" fill="#FFFFFF" />
            <circle key={`ring-${i}`} cx={p.x} cy={p.y} r="5" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" />
          </>
        ))}
        {coords.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill="#FFFFFF" />
        ))}
        {spokes.map((s, i) => (
          <text key={i} x={s.x} y={s.y} fill="#EAEAF6" fontSize="13" textAnchor="middle" dy="-6" style={{ fontWeight: 600 }}>{labels[i]}</text>
        ))}
      </svg>
    </div>
  )
}