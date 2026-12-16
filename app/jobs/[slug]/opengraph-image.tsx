import { getJob, jobs } from '@/lib/jobs'
import { ogSize, renderOgImage } from '@/lib/og-image'
import en from '@/public/locales/en/common.json'

// Preview image shown when a role's link is shared (LinkedIn, WhatsApp, Slack...).
// Link previews have no language, so it uses English, like the LinkedIn posts.
export const size = ogSize
export const contentType = 'image/png'
export const dynamicParams = false

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }))
}

export default async function Image({ params }: { params: { slug: string } }) {
  const job = getJob(params.slug)!
  const workplace = (en.jobs as Record<string, string>)[job.workplace] ?? ''
  return renderOgImage({
    eyebrow: 'Now hiring · Job Match',
    title: job.title,
    details: [job.text.en.location, workplace].filter(Boolean),
    footer: 'Apply at wearepeoplefirst.com/jobs',
  })
}
