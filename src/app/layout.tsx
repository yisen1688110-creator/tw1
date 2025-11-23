import './globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import AnchorNav from '../components/AnchorNav'
import { profile } from '../content/profile'
import { Inter, Noto_Sans_TC } from 'next/font/google'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const noto = Noto_Sans_TC({ subsets: ['latin'], weight: ['400','500','700'], variable: '--font-noto' })

export const metadata: Metadata = {
  title: profile.name,
  description: profile.subtitle,
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: profile.name,
    description: profile.subtitle,
    images: ['/banner-city.jpg'],
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: profile.name,
    description: profile.subtitle,
    images: ['/banner-city.jpg']
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    description: profile.subtitle,
    jobTitle: profile.subtitle,
    knowsAbout: profile.expertise,
    alumniOf: profile.education.map((e: any) => e.school),
    affiliation: ['行政院 / 國發會', '國際資產管理（占位）']
  }

  return (
    <html lang="zh-Hant" className="scroll-smooth">
      <body className="bg-[#071A2C] text-white antialiased">
        <Navbar />
        <AnchorNav />
        {/* AnchorNav will render on md+ sizes for low-key section navigation */}
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      </body>
    </html>
  )
}