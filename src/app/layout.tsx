import type { Metadata, Viewport } from 'next'
import { Graduate, Oswald, Plus_Jakarta_Sans } from 'next/font/google'
import AppShell from '@/components/AppShell'
import './globals.css'

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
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
    <html lang="en" className={`${oswald.variable} ${jakarta.variable} ${graduate.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
