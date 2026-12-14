import type { Metadata } from 'next'
import PosterPhoenixView from '@/components/views/PosterPhoenixView'

export const metadata: Metadata = {
  title: 'Poster Phoenix',
}

export default function PosterPhoenixPage() {
  return <PosterPhoenixView />
}
