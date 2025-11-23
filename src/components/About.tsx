import Section from './Section'
import { profile } from '../content/profile'

export default function About() {
  return (
    <Section id="about" title={profile.about.title}>
      <div className="flex items-center justify-between mb-4">
        <div className="h-px w-24 bg-white/30" />
        <div className="text-xs md:text-sm text-white/70">個人概況與專業定位</div>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {profile.about.items.map((i: { label: string; value: string }, idx: number) => (
          <li key={idx} className="section-card border border-borderBlue p-4 md:p-5 space-y-2">
            <span className="block text-xs uppercase text-gray-300">{i.label}</span>
            <span className="block text-sm md:text-base font-semibold text-white leading-relaxed">{i.value}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}