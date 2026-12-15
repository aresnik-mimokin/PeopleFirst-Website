'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from '@/lib/i18n-context'
import type { Job } from '@/lib/jobs'
import { Button } from '@/components/ui/Button'
import { ApplyForm } from '@/components/jobs/ApplyForm'

function JobList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <>
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  )
}

export function JobDetail({ job }: { job: Job }) {
  const { t, locale } = useTranslation()
  const text = job.text[locale]

  return (
    <>
      <article className="section-padding">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/jobs"
              className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-purple-400"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t('jobs.back')}
            </Link>

            <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              {job.title}
            </h1>
            <div className="mb-8 mt-4 space-y-2 text-muted-foreground">
              <p>
                {text.location} · {t(`jobs.${job.workplace}`)} · {t('jobs.full_time')}
              </p>
              {text.workplaceNote && <p className="text-sm">{text.workplaceNote}</p>}
            </div>
            <Button asChild variant="gradient" size="xl">
              <a href="#apply">{t('jobs.apply')}</a>
            </Button>

            <div className="prose-pf mt-4">
              <h2>{t('jobs.company')}</h2>
              <p>{text.company}</p>
              <h2>{t('jobs.role')}</h2>
              <p>{text.role}</p>
              <JobList title={t('jobs.areas')} items={text.areas} />
              <JobList title={t('jobs.responsibilities')} items={text.responsibilities} />
              <JobList title={t('jobs.requirements')} items={text.requirements} />
              <JobList title={t('jobs.nice_to_have')} items={text.niceToHave} />
              <JobList title={t('jobs.benefits')} items={text.benefits} />
            </div>
          </div>
        </div>
      </article>

      <section
        id="apply"
        aria-labelledby="apply-heading"
        className="section-padding scroll-mt-16 bg-muted/30 dark:bg-navy-900/50"
      >
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <h2 id="apply-heading" className="font-display text-3xl font-bold leading-tight">
              {t('jobs.apply_title')}
            </h2>
            <p className="mb-8 mt-3 text-muted-foreground">{job.title}</p>
            <ApplyForm jobSlug={job.slug} />
          </div>
        </div>
      </section>
    </>
  )
}
