import { Container } from './index'
import { PenLine, LibraryBig, ShieldCheck } from 'lucide-react'

const points = [
  { icon: PenLine, text: 'A distraction-free editor with rich formatting' },
  { icon: LibraryBig, text: 'Drafts and published pieces in one tidy library' },
  { icon: ShieldCheck, text: 'Appwrite auth — only you can edit your documents' },
]

/**
 * Unique logo for the login / signup forms: an acid-lime pen nib
 * with a cobalt ink slit, distinct from the sidebar mark.
 */
export function AuthLogo({ width = '190px' }) {
  return (
    <svg width={width} viewBox="0 0 272 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AppScribe">
      <defs>
        <linearGradient id="authLogoTile" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6F75B" />
          <stop offset="100%" stopColor="#A9D421" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="17" fill="url(#authLogoTile)" />
      {/* pen nib */}
      <path
        d="M32 12 L46 40 C46 47 40 52 32 52 C24 52 18 47 18 40 Z"
        fill="#07090E"
      />
      <path d="M32 22 L32 42" stroke="#C6F135" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="45" r="3" fill="#2E63E7" />
      <text x="76" y="41" fontFamily="Geist, Inter, sans-serif" fontSize="27" fontWeight="700" letterSpacing="-0.5" fill="#F2F5FA">
        App<tspan fontWeight="600" fill="#C6F135">Scribe</tspan>
      </text>
    </svg>
  )
}

/** Split auth layout: premium panel on the left, form card on the right. */
export default function AuthShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="w-full pb-20 pt-10 sm:pt-14">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="panel relative hidden overflow-hidden lg:block">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-cover bg-bottom opacity-45"
              style={{
                backgroundImage:
                  'url(https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85)',
                maskImage: 'linear-gradient(to top, black 30%, transparent)',
                WebkitMaskImage: 'linear-gradient(to top, black 30%, transparent)',
              }}
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cobalt/15 blur-3xl" aria-hidden="true" />
            <div className="relative px-10 py-12">
              <p className="eyebrow">AppScribe</p>
              <h2 className="font-playfair mt-5 text-4xl font-medium italic leading-tight tracking-tight text-ink">
                Your thoughts. <span className="text-lime">Your words.</span>
                <br />
                Your space.
              </h2>
              <div className="mt-6 h-px w-24 bg-gradient-to-r from-lime to-transparent" aria-hidden="true" />
              <ul className="mt-8 space-y-4">
                {points.map((point) => {
                  const Icon = point.icon
                  return (
                    <li key={point.text} className="flex items-center gap-3 text-sm text-ink-secondary">
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-line bg-surface-elevated">
                        <Icon className="h-4 w-4 text-lime" />
                      </span>
                      {point.text}
                    </li>
                  )
                })}
              </ul>
              <div className="h-28" aria-hidden="true" />
            </div>
          </div>

          <div className="panel-elevated mx-auto w-full max-w-md p-7 shadow-panel sm:p-9 lg:mx-0">
            <div className="flex justify-center">
              <AuthLogo width="196px" />
            </div>
            <div className="mt-7 text-center">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink">{title}</h1>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{subtitle}</p>
            </div>
            <div className="mt-7">{children}</div>
          </div>
        </div>
      </Container>
    </div>
  )
}
