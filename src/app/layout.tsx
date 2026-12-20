import type { Metadata, Viewport } from 'next'
import { Barlow, Chakra_Petch, Graduate } from 'next/font/google'
import AppShell from '@/components/AppShell'
import './globals.css'

const chakra = Chakra_Petch({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-chakra',
  display: 'swap',
})

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-barlow',
  display: 'swap',
})

const graduate = Graduate({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-graduate',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'PHOENIX — Inferno Reborn',
    template: '%s — PHOENIX · Inferno Reborn',
  },
  description:
    'PHOENIX — Inferno Reborn: the university TechFest at The ICFAI University, Jaipur. Competitions, workshops, schedule and location.',
  icons: {
    icon: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#040917',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${chakra.variable} ${barlow.variable} ${graduate.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
