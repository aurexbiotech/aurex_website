import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'AUREX Diagnostic Systems',
  description: 'Explore the AUREX clinical biochemistry and automated laboratory diagnostic series from AUREX, including CX300, CX-100, and CX400.',
  path: '/home',
  keywords: ['AUREX', 'clinical biochemistry', 'diagnostic systems', 'automated laboratory analyzers', 'CX300', 'CX-100', 'CX400'],
})

export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
