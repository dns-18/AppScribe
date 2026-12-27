import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-[#0C0F16]/70">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo width="140px" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink-secondary">
              A premium publishing desk for developers — draft in calm, review with
              intent, publish with confidence.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <span className="lime-dot" aria-hidden="true" />
              <span className="mono-label">Midnight Cobalt design system</span>
            </div>
          </div>

          <nav aria-label="Explore">
            <h4 className="mono-label mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Dashboard', to: '/' },
                { label: 'Library', to: '/all-posts' },
                { label: 'New document', to: '/add-post' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-ink-secondary transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Account">
            <h4 className="mono-label mb-4">Account</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Sign in', to: '/login' },
                { label: 'Create account', to: '/signup' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-ink-secondary transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="mono-label mb-4">Project</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'GitHub repository', href: 'https://github.com/dns-18/AppScribe' },
                { label: 'GitHub profile', href: 'https://github.com/dns-18' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer" className="text-ink-secondary transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-muted">© 2026 AppScribe. All rights reserved.</p>
          <p className="font-mono text-xs text-ink-muted">
            React · Appwrite · TinyMCE · <span className="text-cobalt-soft">#2563EB</span> · <span className="text-lime">#C6F135</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
