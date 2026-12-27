import { Link } from 'react-router-dom'
import { Container } from '../components'
import { Button } from '../components/ui/button'
import { LibraryBig, LayoutDashboard, PenLine } from 'lucide-react'
import { OrbitFigure } from '../components/Figures'

function NotFound() {
  return (
    <div className="w-full pb-20 pt-14">
      <Container>
        <div className="panel relative overflow-hidden px-6 py-16 text-center">
          <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <OrbitFigure className="mx-auto w-44 animate-soft-float" />
            <p className="eyebrow mt-8">Error 404</p>
            <h1 className="mt-3 text-5xl font-bold tracking-tight text-ink sm:text-6xl">This page drifted off.</h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-ink-secondary">
              The document or page you are looking for does not exist, or it may have
              been moved back into drafts.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/"><LayoutDashboard className="h-4 w-4" /> Back to dashboard</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/all-posts"><LibraryBig className="h-4 w-4" /> Browse library</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link to="/add-post"><PenLine className="h-4 w-4" /> Write instead</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default NotFound
