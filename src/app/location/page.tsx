import type { Metadata } from 'next'
import LocationView from '@/components/views/LocationView'

export const metadata: Metadata = {
  title: 'Location',
}

export default function LocationPage() {
  return <LocationView />
}
