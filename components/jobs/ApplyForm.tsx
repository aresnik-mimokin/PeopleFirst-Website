'use client'

import { useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { sendGAEvent } from '@next/third-parties/google'
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import { useTranslation } from '@/lib/i18n-context'
import { CV_EXTENSIONS, isAllowedCv, LINKEDIN_PATTERN } from '@/lib/jobs'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface ApplyFormData {
  name: string
  email: string
  location: string
  linkedin: string
  message: string
  cv: FileList
  consent: boolean
  website: string
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

const fieldClass = (hasError: boolean) =>
  cn(
    'w-full rounded-xl border bg-background px-4 text-sm transition-colors',
    'placeholder:text-muted-foreground/50',
    'focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent',
    hasError ? 'border-red-500/70 focus:ring-red-500/50' : 'border-input',
  )

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && (
          <span className="ml-0.5 text-purple-400" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

/** Without a jobSlug the application goes in as a general CV. */
export function ApplyForm({ jobSlug }: { jobSlug?: string }) {
  const { t, locale } = useTranslation()
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplyFormData>()

  // Messages are stored as translation keys so they follow the language toggle.
  const errorText = (field: keyof ApplyFormData) => {
    const key = errors[field]?.message
    return key ? t(key) : undefined
  }
  const aria = (field: keyof ApplyFormData) => ({
    'aria-invalid': !!errors[field],
    'aria-describedby': errors[field] ? `apply-${field}-error` : undefined,
  })
  const notBlank = (value: string) => value.trim().length > 1 || 'jobs.error_required'

  const onSubmit = async (data: ApplyFormData) => {
    setStatus('loading')
    try {
      const body = new FormData()
      body.set('job', jobSlug ?? '')
      body.set('locale', locale)
      body.set('name', data.name)
      body.set('email', data.email)
      body.set('location', data.location)
      body.set('linkedin', data.linkedin)
      body.set('message', data.message)
      body.set('website', data.website)
      body.set('consent', String(data.consent))
      body.set('cv', data.cv[0])

      const res = await fetch('/api/apply', { method: 'POST', body })
      if (!res.ok) throw new Error('Failed')
      sendGAEvent('event', 'job_application', { job: jobSlug ?? 'general' })
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border border-border/60 bg-card p-10 text-center"
      >
        <CheckCircle2 className="h-14 w-14 text-green-500" aria-hidden="true" />
        <h3 className="font-display text-2xl font-bold">{t('jobs.success_title')}</h3>
        <p className="text-muted-foreground">{t('jobs.success_message')}</p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label={t('jobs.form_label')}
      className="flex flex-col gap-5 rounded-2xl border border-border/60 bg-card p-6 md:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="apply-name" label={t('jobs.name')} required error={errorText('name')}>
          <input
            id="apply-name"
            autoComplete="name"
            className={cn(fieldClass(!!errors.name), 'h-11')}
            {...aria('name')}
            {...register('name', { validate: notBlank })}
          />
        </Field>
        <Field id="apply-email" label={t('jobs.email')} required error={errorText('email')}>
          <input
            id="apply-email"
            type="email"
            autoComplete="email"
            className={cn(fieldClass(!!errors.email), 'h-11')}
            {...aria('email')}
            {...register('email', {
              required: 'jobs.error_email',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'jobs.error_email' },
            })}
          />
        </Field>
        <Field
          id="apply-location"
          label={t('jobs.location')}
          required
          error={errorText('location')}
        >
          <input
            id="apply-location"
            placeholder={t('jobs.location_placeholder')}
            className={cn(fieldClass(!!errors.location), 'h-11')}
            {...aria('location')}
            {...register('location', { validate: notBlank })}
          />
        </Field>
        <Field
          id="apply-linkedin"
          label={t('jobs.linkedin')}
          required
          error={errorText('linkedin')}
        >
          <input
            id="apply-linkedin"
            placeholder="linkedin.com/in/..."
            className={cn(fieldClass(!!errors.linkedin), 'h-11')}
            {...aria('linkedin')}
            {...register('linkedin', {
              validate: (value) => LINKEDIN_PATTERN.test(value.trim()) || 'jobs.error_linkedin',
            })}
          />
        </Field>
      </div>

      <Field
        id="apply-cv"
        label={t('jobs.cv')}
        required
        hint={t('jobs.cv_hint')}
        error={errorText('cv')}
      >
        <input
          id="apply-cv"
          type="file"
          accept={CV_EXTENSIONS.join(',')}
          className={cn(
            fieldClass(!!errors.cv),
            'py-2.5 file:mr-4 file:rounded-full file:border-0 file:bg-purple-500/10 file:px-4 file:py-1.5 file:text-sm file:font-medium file:text-purple-500',
          )}
          {...aria('cv')}
          {...register('cv', {
            validate: (files) =>
              (files?.length === 1 && isAllowedCv(files[0])) || 'jobs.error_cv',
          })}
        />
      </Field>

      <Field id="apply-message" label={t('jobs.message')}>
        <textarea
          id="apply-message"
          rows={4}
          maxLength={3000}
          placeholder={t('jobs.message_placeholder')}
          className={cn(fieldClass(false), 'resize-none py-3')}
          {...register('message')}
        />
      </Field>

      {/* Honeypot: people never see it, bots fill it in. */}
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input
            id="apply-consent"
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-purple-700"
            {...aria('consent')}
            {...register('consent', { required: 'jobs.error_consent' })}
          />
          <span>{t('jobs.consent')}</span>
        </label>
        {errors.consent && (
          <p id="apply-consent-error" role="alert" className="mt-1.5 text-xs text-red-400">
            {errorText('consent')}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          {t('jobs.error_submit')}
        </div>
      )}

      <Button type="submit" variant="gradient" size="xl" disabled={status === 'loading'}>
        {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {status === 'loading' ? t('jobs.sending') : t(jobSlug ? 'jobs.apply' : 'jobs.send_cv')}
      </Button>
    </form>
  )
}
