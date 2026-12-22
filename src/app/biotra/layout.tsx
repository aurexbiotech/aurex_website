import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'BIOTRA Diagnostic Systems',
  description: 'Explore the BIOTRA clinical biochemistry and automated laboratory diagnostic series from AUREX, including CX300, BC-15, and CX400.',
  path: '/biotra',
  keywords: ['BIOTRA', 'clinical biochemistry', 'diagnostic systems', 'automated laboratory analyzers', 'CX300', 'BC-15', 'CX400'],
})

export default function BiotraLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children
}
