import Hero from '../components/Hero'
import About from '../components/About'
import Expertise from '../components/Expertise'
import Contributions from '../components/Contributions'
import Education from '../components/Education'
import Philosophy from '../components/Philosophy'
import Section from '../components/Section'
import ContactForm from '../components/ContactForm'
import { profile } from '../content/profile'
import Timeline from '../components/Timeline'
import RadarChart from '../components/RadarChart'
import ValuePillars from '../components/ValuePillars'
import Stats from '../components/Stats'
import ServicesFlow from '../components/ServicesFlow'

export default function Page() {
  return (
    <main className="w-full py-8 md:py-14 space-y-6 md:space-y-10">
      <Section id="hero" backgroundImage="/bg-hero.png">
        <Hero />
      </Section>
      <Stats />
      <Timeline />
      <Section id="radar" backgroundImage="/RADAR.png">
        <RadarChart />
      </Section>
      <Section id="pillars" backgroundImage="/ABOUT.png">
        <ValuePillars />
      </Section>
      <Section id="about" backgroundImage="/ABOUT.png">
        <About />
      </Section>
      <Section id="domains" backgroundImage="/DOMAINS.png">
        <Expertise />
      </Section>
      <Section id="public" backgroundImage="/PUBLIC%20SECTOR.png">
        <Contributions />
      </Section>
      <Section id="education" backgroundImage="/ABOUT.png">
        <Education />
      </Section>
      <Philosophy />
      <Section id="contact" title={profile.contact.title} backgroundImage="/bg-contact.png">
        <div className="mb-4 text-white/80">{profile.contact.description}</div>
        <ContactForm />
      </Section>
      <Section id="service-flow" title="服務架構與合作流程" backgroundImage="/bg-service.png">
        <ServicesFlow />
      </Section>
    </main>
  )
}