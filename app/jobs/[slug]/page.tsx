import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getJob, jobs, type Job } from '@/lib/jobs'
import { JobDetail } from '@/components/jobs/JobDetail'

export const dynamicParams = false

export function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const job = getJob(params.slug)
  if (!job) return {}
  const { summary, location } = job.text.en
  const workplace = { remote: 'Remote', hybrid: 'Hybrid', flexible: 'Remote or hybrid' }[job.workplace]
  const description = `${summary} ${workplace}, ${location}.`

  return {
    title: job.title,
    description,
    alternates: { canonical: `/jobs/${job.slug}` },
    openGraph: { title: job.title, description, url: `/jobs/${job.slug}` },
  }
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const htmlList = (title: string, items?: string[]) =>
  items?.length
    ? `<h3>${title}</h3><ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    : ''

/** Structured data that makes the role eligible for Google's job search. */
function jobPostingSchema(job: Job) {
  const text = job.text.en
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: [
      `<p>${escapeHtml(text.company)}</p>`,
      `<p>${escapeHtml(text.role)}</p>`,
      text.workplaceNote ? `<p>${escapeHtml(text.workplaceNote)}</p>` : '',
      htmlList('Where you could work', text.areas),
      htmlList("What you'll do", text.responsibilities),
      htmlList("What you'll bring", text.requirements),
      htmlList('Nice to have', text.niceToHave),
      htmlList("What's on offer", text.benefits),
    ].join(''),
    datePosted: job.datePosted,
    employmentType: 'FULL_TIME',
    hiringOrganization: 'confidential',
    directApply: true,
    ...(job.workplace !== 'hybrid'
      ? {
          jobLocationType: 'TELECOMMUTE',
          applicantLocationRequirements: job.places.map((place) => ({
            '@type': 'Country',
            name: place.countryName,
          })),
        }
      : {}),
    ...(job.workplace !== 'remote'
      ? {
          jobLocation: job.places.map((place) => ({
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              ...(place.city ? { addressLocality: place.city } : {}),
              addressCountry: place.country,
            },
          })),
        }
      : {}),
  }
}

export default function JobPage({ params }: { params: { slug: string } }) {
  const job = getJob(params.slug)
  if (!job) notFound()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jobPostingSchema(job)).replace(/</g, '\\u003c'),
        }}
      />
      <JobDetail job={job} />
    </>
  )
}
