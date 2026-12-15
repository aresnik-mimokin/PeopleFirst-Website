import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'
import { getJob, isAllowedCv, LINKEDIN_PATTERN } from '@/lib/jobs'

const applySchema = z.object({
  job: z.string().max(200),
  locale: z.enum(['en', 'es']),
  name: z.string().trim().min(2).max(200),
  email: z.string().trim().email().max(200),
  location: z.string().trim().min(2).max(200),
  linkedin: z.string().trim().max(300).regex(LINKEDIN_PATTERN),
  message: z.string().trim().max(3000),
  consent: z.literal('true'),
})

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData()

    // Honeypot filled in: a bot. Pretend it worked.
    if (form.get('website')) return NextResponse.json({ success: true })

    const parsed = applySchema.safeParse(Object.fromEntries(form))
    const cv = form.get('cv')
    if (!parsed.success || !cv || typeof cv === 'string' || !isAllowedCv(cv)) {
      return NextResponse.json({ error: 'Validation failed' }, { status: 400 })
    }

    const { job: slug, locale, name, email, location, linkedin, message } = parsed.data
    const job = slug ? getJob(slug) : undefined
    if (slug && !job) {
      return NextResponse.json({ error: 'This role is no longer open' }, { status: 400 })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set')
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 })
    }

    const jobTitle = job?.title ?? 'CV general'
    const rows: [string, string][] = [
      ['Vacante', jobTitle],
      ['Nombre', name],
      ['Email', email],
      ['Ubicación', location],
      ['LinkedIn', linkedin],
      ['Idioma de la web', locale === 'es' ? 'Español' : 'Inglés'],
      ['Mensaje', message || '-'],
      ['Consentimiento', `Aceptado el ${new Date().toISOString()}`],
    ]

    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: 'PeopleFirst Job Match <onboarding@resend.dev>',
      // Same recipient rule as the contact form.
      to: [process.env.RESEND_TO_EMAIL ?? 'carla@wearepeoplefirst.com'],
      reply_to: email,
      subject: `Job Match: ${name} - ${jobTitle}`.replace(/[\r\n]+/g, ' '),
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2 style="color: #7C3AED;">Nueva postulación en Job Match</h2>
          <table style="width: 100%; border-collapse: collapse;">
            ${rows
              .map(
                ([label, value]) => `<tr>
              <td style="padding: 8px 0; color: #6B7280; width: 140px; vertical-align: top;"><strong>${label}</strong></td>
              <td style="padding: 8px 0; white-space: pre-wrap;">${escapeHtml(value)}</td>
            </tr>`,
              )
              .join('')}
          </table>
          <p style="color: #6B7280;">El CV está adjunto. Si respondés este mail, le llega a la persona que se postuló.</p>
        </div>
      `,
      attachments: [{ filename: cv.name, content: Buffer.from(await cv.arrayBuffer()).toString('base64') }],
    })

    if (error) {
      console.error('Resend send error:', JSON.stringify(error))
      return NextResponse.json({ error: 'Failed to send' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Apply route exception:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
