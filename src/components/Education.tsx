import Section from './Section'
import { profile } from '../content/profile'

export default function Education() {
  return (
    <Section id="education" title="學歷背景">
      <ul className="space-y-3 md:space-y-4">
        {profile.education.map((edu: any, i: number) => (
          <li key={i} className="section-card border border-borderBlue p-4 md:p-5 space-y-2">
            <div className="font-medium text-white leading-relaxed">{edu.school}{edu.degree ? `｜${edu.degree}` : ''}</div>
            {Array.isArray(edu.details) && (
              <ul className="mt-2 space-y-2 list-disc list-inside text-gray-300 leading-relaxed">
                {edu.details.map((d: string, j: number) => (
                  <li key={j}>{d}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}