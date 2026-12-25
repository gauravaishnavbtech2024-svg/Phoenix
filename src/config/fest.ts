import { EVENTS } from './events'

// ALL festival content lives in /src/config. Anything marked TODO is a placeholder — nothing here is official.
export const FEST = {
  name: 'PHOENIX',
  tagline: 'INFERNO REBORN',
  slogan: 'Where Innovation Ignites and Legends Rise.',
  startDate: '2027-02-04T09:00:00+05:30' as string | null,
  dateDisplay: '4th & 5th Feb 2027',
  collegeName: 'The ICFAI University, Jaipur',
  address: 'Near Cambay Golf Resort, Agra Road, Jamdoli, Jaipur - 302 031, Rajasthan' as string | null,
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=The+ICFAI+University%2C+Jaipur' as string | null,
  mapEmbedUrl: 'https://www.google.com/maps?q=The+ICFAI+University%2C+Jaipur&output=embed' as string | null,
  mapsPlaceUrl: 'https://maps.app.goo.gl/isiHgMnt4ggzEKvAA' as string | null,
  email: null as string | null,
  phone: null as string | null, // TODO
  formEndpoint: null as string | null, // TODO https endpoint (e.g. Formspree) that accepts JSON POST
  social: {
    instagram: 'https://www.instagram.com/icfaitech_jaipur/',
    linkedin: 'https://www.linkedin.com/company/icfaitech-jaipur/posts/',
    youtube: 'https://www.youtube.com/@TheICFAIUniversityJaipur',
  } as Record<string, string | null>,
  placeholderContent: true, // set false once descriptions, rules, venues and timings are official
  stats: [
    { label: 'Events', value: EVENTS.length },
    { label: 'Days', value: 2 },
    { label: 'Game Titles', value: 3 },
    { label: 'Open Mic Acts', value: 4 },
  ] as { label: string; value: number; suffix?: string }[],
}

export const COMMITTEE: { role: string; name: string; phone?: string }[] = [
  { role: 'Student Coordinator', name: 'Harshit Sharma', phone: '9560501131' },
  { role: 'Student Coordinator', name: 'Nikhar Mittal', phone: '8006780052' },
]

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Contact', to: '/contact' },
  { label: 'Location', to: '/location' },
]
