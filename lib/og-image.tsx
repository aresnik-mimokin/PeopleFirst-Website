import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

/**
 * Link preview images (LinkedIn, WhatsApp, Slack, X...).
 * Shared by the site-wide default and each Job Match role.
 */
export const ogSize = { width: 1200, height: 630 }

const fontDir = join(process.cwd(), 'lib', 'og-fonts')

async function loadFonts() {
  const [syne, dmSans, dmSansMedium] = await Promise.all([
    readFile(join(fontDir, 'syne-latin-700-normal.woff')),
    readFile(join(fontDir, 'dm-sans-latin-400-normal.woff')),
    readFile(join(fontDir, 'dm-sans-latin-500-normal.woff')),
  ])
  return [
    { name: 'Syne', data: syne, weight: 700 as const, style: 'normal' as const },
    { name: 'DM Sans', data: dmSans, weight: 400 as const, style: 'normal' as const },
    { name: 'DM Sans', data: dmSansMedium, weight: 500 as const, style: 'normal' as const },
  ]
}

interface OgImageProps {
  /** Small label above the title. */
  eyebrow: string
  title: string
  /** Short facts shown as pills under the title (location, workplace...). */
  details?: string[]
  /** Line at the bottom right. */
  footer: string
}

export async function renderOgImage({ eyebrow, title, details = [], footer }: OgImageProps) {
  const titleSize = title.length > 40 ? 64 : title.length > 28 ? 76 : 88

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0D0A1A',
          backgroundImage:
            'radial-gradient(circle at 100% 0%, rgba(168,85,247,0.28) 0%, rgba(13,10,26,0) 55%), radial-gradient(circle at 0% 100%, rgba(124,158,248,0.18) 0%, rgba(13,10,26,0) 50%)',
          fontFamily: 'DM Sans',
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', fontFamily: 'Syne', fontSize: 34 }}>
          <span>People</span>
          <span style={{ color: '#A855F7' }}>First</span>
          <span style={{ marginLeft: 14, fontSize: 22, color: '#9CA3AF' }}>Talent Partners</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: 3,
              color: '#818CF8',
              marginBottom: 20,
            }}
          >
            {eyebrow.toUpperCase()}
          </div>
          <div
            style={{
              display: 'flex',
              fontFamily: 'Syne',
              fontSize: titleSize,
              lineHeight: 1.05,
              maxWidth: 1050,
            }}
          >
            {title}
          </div>
          {details.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 36 }}>
              {details.map((detail) => (
                <div
                  key={detail}
                  style={{
                    display: 'flex',
                    fontSize: 26,
                    padding: '10px 22px',
                    borderRadius: 999,
                    backgroundColor: '#1A1033',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#E5E7EB',
                  }}
                >
                  {detail}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              width: 120,
              height: 6,
              borderRadius: 3,
              backgroundImage: 'linear-gradient(90deg, #A855F7, #7C9EF8)',
            }}
          />
          <div style={{ display: 'flex', fontSize: 26, color: '#9CA3AF' }}>{footer}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await loadFonts() },
  )
}
