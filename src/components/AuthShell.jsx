import { Container, Logo } from './index'
import { OrbitFigure } from './Figures'
import { PenLine, LibraryBig, ShieldCheck } from 'lucide-react'

const points = [
  { icon: PenLine, text: 'A distraction-free editor with rich formatting' },
  { icon: LibraryBig, text: 'Drafts and published pieces in one tidy library' },
  { icon: ShieldCheck, text: 'Appwrite auth — only you can edit your documents' },
]

/** Split auth layout: figure + value props on the left, form card on the right. */
export default function AuthShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="w-full pb-20 pt-10 sm:pt-14">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="panel relative hidden overflow-hidden px-10 py-12 lg:block">
            <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cobalt/20 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <OrbitFigure className="mx-auto w-full max-w-[300px] animate-soft-float" />
              <h2 className="mt-8 text-3xl font-bold tracking-tight text-ink">
                Write in the dark.<br />
                <span className="text-cobalt-soft">Publish in cobalt.</span>
              </h2>
              <ul className="mt-7 space-y-3.5">
                {points.map((point) => {
                  const Icon = point.icon
                  return (
                    <li key={point.text} className="flex items-center gap-3 text-sm text-ink-secondary">
                      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-cobalt/40 bg-cobalt-surface">
                        <Icon className="h-4 w-4 text-cobalt-soft" />
                      </span>
                      {point.text}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>

          <div className="panel-elevated mx-auto w-full max-w-md p-7 shadow-panel sm:p-9 lg:mx-0">
            <div className="flex justify-center">
              <Logo width="150px" />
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
