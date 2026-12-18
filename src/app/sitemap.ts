import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/seo'
import { HEMOTX_ENABLED } from '@/lib/productAvailability'

const publicRoutes = [
  '/',
  '/about',
  '/application',
  '/capabilities',
  '/company',
  '/contact',
  '/itsolutions',
  '/legal',
  '/products',
  '/products/biochemistry',
  '/products/biochemistry/details',
  ...(HEMOTX_ENABLED ? ['/products/haematology'] : []),
  '/products/fc-2100',
  '/products/dermatology',
  '/products/pathology',
  '/biotra',
  '/solutions',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return publicRoutes.map((path) => ({
    url: path === '/' ? siteUrl : `${siteUrl}${path}`,
    lastModified,
  }))
}
