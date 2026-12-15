'use client'

import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { useTranslation } from '@/lib/i18n-context'
import { jobs } from '@/lib/jobs'
import { ApplyForm } from '@/components/jobs/ApplyForm'

export function JobIndex() {
  const { t, locale } = useTranslation()

  return (
    <>
      <section className="section-padding">
        <div className="container">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-500">
              {t('jobs.eyebrow')}
            </p>
            <h1 className="mb-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
              {t('jobs.title')}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">{t('jobs.subtitle')}</p>
          </div>

          {jobs.length === 0 ? (
            <p className="text-center text-muted-foreground">{t('jobs.empty')}</p>
          ) : (
            <ul className="mx-auto flex max-w-4xl flex-col gap-5" role="list">
              {jobs.map((job) => (
                <li key={job.slug}>
                  <Link
                    href={`/jobs/${job.slug}`}
                    className="group flex flex-col gap-5 rounded-2xl border border-border/60 bg-card p-6 transition-colors duration-300 hover:border-purple-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex-row md:items-center md:justify-between md:p-8"
                  >
                    <div>
                      <h2 className="font-display text-xl font-bold leading-snug transition-colors group-hover:text-purple-400">
                        {job.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {job.text[locale].summary}
                      </p>
                      <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-500" aria-hidden="true" />
                        <span>
                          {t(`jobs.${job.workplace}`)} · {job.text[locale].location}
                        </span>
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-purple-500">
                      {t('jobs.view')}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section
        aria-labelledby="no-match-heading"
        className="section-padding bg-muted/30 dark:bg-navy-900/50"
      >
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <h2 id="no-match-heading" className="font-display text-3xl font-bold leading-tight">
              {t('jobs.no_match_title')}
            </h2>
            <p className="mb-8 mt-3 leading-relaxed text-muted-foreground">
              {t('jobs.no_match_text')}
            </p>
            <ApplyForm />
          </div>
        </div>
      </section>
    </>
  )
}
