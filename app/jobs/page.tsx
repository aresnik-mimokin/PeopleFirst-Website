import type { Metadata } from 'next'
import { JobIndex } from '@/components/jobs/JobIndex'

export const metadata: Metadata = {
  title: 'Job Match: Open Tech & AI Jobs',
  description:
    'Open engineering and AI jobs in LATAM, remote and hybrid. Find your next match and apply in minutes.',
  alternates: { canonical: '/jobs' },
}

export default function JobsPage() {
  return <JobIndex />
}
