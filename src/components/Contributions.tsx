import Section from './Section'
import { profile } from '../content/profile'

export default function Contributions() {
  return (
    <Section id="contributions" title="公職貢獻與產業推動">
      <ul className="space-y-3 md:space-y-4">
        {profile.contributions.map((item: string, i: number) => (
          <li key={i} className="section-card border border-borderBlue p-4 md:p-5 text-gray-300 leading-relaxed">{item}</li>
        ))}
      </ul>
    </Section>
  )
}