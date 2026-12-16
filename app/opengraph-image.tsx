import { ogSize, renderOgImage } from '@/lib/og-image'

// Default preview image when a page of the site is shared.
export const size = ogSize
export const contentType = 'image/png'
export const alt = 'PeopleFirst Talent Partners — Tech recruiting partner for fintechs'

export default function Image() {
  return renderOgImage({
    eyebrow: 'Tech & AI recruiting',
    title: 'The talent behind your growth',
    details: ['Engineering', 'Data', 'AI', 'LATAM · US · Europe'],
    footer: 'wearepeoplefirst.com',
  })
}
