import React, { useEffect, useRef, useState } from 'react'
import appwriteService from "../appwrite/config"
import { Container, PostCard, Button } from '../components'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Skeleton } from '../components/ui/skeleton'
import { EditorFigure, WorkflowFigure, LibraryFigure } from '../components/Figures'
import {
  PenLine, LibraryBig, ArrowRight, FileText, CircleCheck,
  FileClock, Type, ShieldCheck, Gauge, Sparkles,
} from 'lucide-react'

const features = [
  {
    icon: PenLine,
    title: 'A distraction-free desk',
    body: 'A dark, editorial canvas with rich formatting, media, tables and code — powered by a self-hosted TinyMCE editor that never phones home.',
  },
  {
    icon: LibraryBig,
    title: 'A library that stays tidy',
    body: 'Search, filter by Published or Draft, and sort your documents in seconds. Every card shows status, read time and last update at a glance.',
  },
  {
    icon: ShieldCheck,
    title: 'Your words, your backend',
    body: 'Authentication, database and file storage run on Appwrite with per-user permissions. Only the author can edit or delete a document.',
  },
  {
    icon: Gauge,
    title: 'Fast by construction',
    body: 'Route-level code-splitting keeps the editor stack out of the reader bundle, so published posts load like a product, not a template.',
  },
]

const steps = [
  { n: '01', title: 'Draft', body: 'Start from a blank page or pick up a draft. Write with headings, lists, links, images and code blocks.' },
  { n: '02', title: 'Review', body: 'Set a featured image, check the slug, and flip the status only when the piece reads the way you want.' },
  { n: '03', title: 'Publish', body: 'One click puts it in the library for every reader — with a clean reading page, progress bar and read time.' },
]

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const authStatus = useSelector((state) => state.auth.status)
  const userData = useSelector((state) => state.auth.userData)
  const homeRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      // All visible documents (incl. drafts) for honest dashboard stats;
      // fall back to published-only if the backend denies the wider read.
      let result = await appwriteService.getPosts([])
      if (!result) result = await appwriteService.getPosts()
      if (!cancelled) {
        if (result) setPosts(result.documents)
        setLoading(false)
      }
    })()
    return () => { cancelled = true }
  }, [])

  useScrollReveal(homeRef, [posts.length, loading])

  const published = posts.filter((p) => p.status !== 'inactive')
  const drafts = posts.filter((p) => p.status === 'inactive')
  const totalWords = posts.reduce((sum, p) => {
    const text = p.content ? p.content.replace(/<[^>]*>/g, ' ') : ''
    return sum + text.split(/\s+/).filter(Boolean).length
  }, 0)
  const firstName = userData?.name?.trim().split(/\s+/)[0]

  const stats = [
    { icon: FileText, label: 'Documents', value: posts.length },
    { icon: CircleCheck, label: 'Published', value: published.length, lime: true },
    { icon: FileClock, label: 'Drafts', value: drafts.length },
    { icon: Type, label: 'Words written', value: totalWords.toLocaleString('en-IN') },
  ]

  return (
    <div ref={homeRef} className="w-full pb-20">
      {/* ---------- Hero / dashboard header ---------- */}
      <Container className="pt-10 sm:pt-14">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cobalt/20 blur-3xl" aria-hidden="true" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="lime-dot" aria-hidden="true" />
                <p className="eyebrow">{authStatus ? 'Your workspace' : 'AppScribe · Midnight Cobalt'}</p>
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl xl:text-6xl">
                {authStatus
                  ? <>{greeting()}{firstName ? `, ${firstName}` : ''}.<br /><span className="text-cobalt-soft">What will you publish?</span></>
                  : <>Write in the dark.<br /><span className="text-cobalt-soft">Publish in cobalt.</span></>}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-ink-secondary">
                {authStatus
                  ? 'Your documents, drafts and published pieces — one calm desk. Start something new, or pick up exactly where you left off.'
                  : 'AppScribe is a premium, developer-focused publishing workspace: a distraction-free editor, a tidy document library, and a reading experience that feels like a product.'}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to={authStatus ? '/add-post' : '/signup'}>
                    <PenLine className="h-4 w-4" />
                    {authStatus ? 'Create new document' : 'Start writing free'}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/all-posts">
                    <LibraryBig className="h-4 w-4" /> Browse the library
                  </Link>
                </Button>
              </div>
              <p className="mono-label mt-7">React · Appwrite · TinyMCE · Redux</p>
            </div>
            <div className="relative hidden md:block">
              <EditorFigure className="w-full animate-soft-float drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]" />
            </div>
          </div>
        </div>

        {/* ---------- Real stats ---------- */}
        <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4" data-reveal>
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="panel p-5 transition-colors hover:border-cobalt/50">
                <div className="flex items-center justify-between">
                  <p className="mono-label">{stat.label}</p>
                  <Icon className={`h-4 w-4 ${stat.lime ? 'text-lime' : 'text-cobalt-soft'}`} />
                </div>
                {loading
                  ? <Skeleton className="mt-3 h-9 w-16" />
                  : <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{stat.value}</p>}
              </div>
            )
          })}
        </div>
      </Container>

      {/* ---------- Latest documents ---------- */}
      <Container className="pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            <p className="eyebrow">From the library</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Recent documents</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-ink-secondary">
              The latest published pieces, straight from the database — no placeholder
              content, no invented numbers.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link to="/all-posts">View all <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="panel overflow-hidden">
                <Skeleton className="aspect-[16/10] w-full rounded-none" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : published.length === 0 ? (
          <div className="panel mt-8 px-6 py-14 text-center" data-reveal>
            <LibraryFigure className="mx-auto w-full max-w-sm" />
            <h3 className="mt-6 text-xl font-semibold text-ink">The library is waiting for its first piece</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              Nothing published yet. Write the first document and it will appear here
              for every reader.
            </p>
            <Button asChild className="mt-6">
              <Link to={authStatus ? '/add-post' : '/signup'}>
                <PenLine className="h-4 w-4" /> Write the first document
              </Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {published.slice(0, 6).map((post, index) => (
              <div key={post.$id} data-reveal className={index === 0 ? 'sm:col-span-2 xl:col-span-1' : ''}>
                <PostCard {...post} featured={index === 0} />
              </div>
            ))}
          </div>
        )}
      </Container>

      {/* ---------- Features ---------- */}
      <Container className="pt-20">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">Why AppScribe</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built like a developer tool.<br />Finished like a product.
          </h2>
          <p className="mt-4 text-sm leading-7 text-ink-secondary sm:text-base">
            Every screen follows one design system — Midnight Black surfaces, Electric
            Cobalt actions, and Acid Lime reserved for the moments that matter.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} data-reveal className="panel group p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/60">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cobalt/40 bg-cobalt-surface">
                  <Icon className="h-5 w-5 text-cobalt-soft" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{feature.body}</p>
              </div>
            )
          })}
        </div>
      </Container>

      {/* ---------- Workflow ---------- */}
      <Container className="pt-20">
        <div className="panel overflow-hidden px-6 py-12 sm:px-10" data-reveal>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow eyebrow-lime">The workflow</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">Draft. Review. Publish.</h2>
              <p className="mt-4 text-sm leading-7 text-ink-secondary">
                Three states, zero ceremony. A document is a draft until you say
                otherwise — then it is live, with the same care in typography your
                readers deserve.
              </p>
              <div className="mt-8 space-y-5">
                {steps.map((step) => (
                  <div key={step.n} className="flex gap-4">
                    <span className="font-mono text-sm font-semibold text-cobalt-soft">{step.n}</span>
                    <div>
                      <h3 className="font-semibold text-ink">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-ink-secondary">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <WorkflowFigure className="w-full" />
          </div>
        </div>
      </Container>

      {/* ---------- CTA ---------- */}
      <Container className="pt-16">
        <div className="panel-blue relative overflow-hidden px-6 py-14 text-center sm:px-10" data-reveal>
          <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <Sparkles className="mx-auto h-6 w-6 text-lime" />
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Your next piece deserves a better desk.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ink-secondary">
              Create an account, open the editor, and publish something you are proud
              to link from your portfolio.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="lime">
                <Link to={authStatus ? '/add-post' : '/signup'}>
                  {authStatus ? 'Create new document' : 'Create free account'} <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/all-posts">Read first</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Home
