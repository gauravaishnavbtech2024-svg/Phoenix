import { EVENTS } from './events'

// ALL festival content lives in /src/config. Anything marked TODO is a placeholder — nothing here is official.
export const FEST = {
  name: 'PHOENIX',
  tagline: 'INFERNO REBORN',
  slogan: 'Where Innovation Ignites and Legends Rise.',
  startDate: null as string | null, // TODO ISO date e.g. '2027-02-20T09:00:00' → enables the countdown (2-day event)
  collegeName: 'The ICFAI University, Jaipur',
  address: null as string | null, // optional street address; map + directions already work from the place name below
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

export const COMMITTEE = [
  { role: 'Faculty Coordinator', name: 'TODO: Name' },
  { role: 'Student Coordinator', name: 'TODO: Name' },
  { role: 'Student Coordinator', name: 'TODO: Name' },
]

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Contact', to: '/contact' },
  { label: 'Location', to: '/location' },
  { label: 'Poster Phoenix', to: '/poster-phoenix' },
]
