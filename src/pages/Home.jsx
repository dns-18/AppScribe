import React, { useEffect, useRef, useState } from 'react'
import appwriteService from "../appwrite/config"
import { Container, PostCard, Button } from '../components'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Skeleton } from '../components/ui/skeleton'
import { WorkflowFigure, LibraryFigure } from '../components/Figures'
import HeroVisual from '../components/HeroVisual'
import { getLenis } from '../lib/lenis'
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
      {/* ---------- Lithos-style full-screen hero, AppScribe words, acid lime ---------- */}
      <section
        className="font-inter relative w-full overflow-hidden bg-black tracking-[-0.02em]"
        style={{ height: '100dvh' }}
      >
        <HeroVisual />

        {/* Center pill nav */}
        <div className="absolute left-1/2 top-5 z-[100] hidden -translate-x-1/2 pointer-events-auto items-center gap-1 rounded-full border border-white/30 bg-white/20 px-2 py-2 backdrop-blur-md md:flex">
          <Link to="/" className="rounded-full px-4 py-1.5 text-sm font-medium text-white">Dashboard</Link>
          <Link to="/all-posts" className="rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20 hover:text-white">Library</Link>
          <button
            type="button"
            onClick={() => { const el = document.getElementById('features'); if (!el) return; const lenis = getLenis(); if (lenis) lenis.scrollTo(el, { offset: -24, duration: 1.4 }); else el.scrollIntoView({ behavior: 'smooth' }) }}
            className="rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            Features
          </button>
          <Link to={authStatus ? '/add-post' : '/login'} className="rounded-full px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/20 hover:text-white">
            {authStatus ? 'Write' : 'Sign In'}
          </Link>
        </div>
        {!authStatus && (
          <Link
            to="/signup"
            className="absolute right-5 top-5 z-[100] hidden rounded-full bg-white pointer-events-auto px-6 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100 md:block"
          >
            Sign Up
          </Link>
        )}

        {/* Heading */}
        <div className="pointer-events-none absolute left-0 right-0 top-[14%] z-50 flex flex-col items-center px-5 text-center">
          <h1 className="leading-[0.95] text-white">
            <span
              className="hero-anim hero-reveal font-playfair block text-5xl font-normal italic text-lime sm:text-7xl md:text-8xl"
              style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
            >
              Your thoughts.
            </span>
            <span
              className="hero-anim hero-reveal -mt-1 block text-5xl font-normal text-lime/90 sm:text-7xl md:text-8xl"
              style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
            >
              your words.
            </span>
          </h1>
          <p className="hero-anim hero-fade mt-5 text-sm text-white/75" style={{ animationDelay: '0.6s' }}>
            {authStatus
              ? `${greeting()}${firstName ? `, ${firstName}` : ''} — your space is ready.`
              : 'AppScribe · a premium writing workspace'}
          </p>
        </div>

        {/* Bottom-left paragraph */}
        <div className="hero-anim hero-fade absolute bottom-14 left-10 z-50 hidden max-w-[260px] sm:block md:left-14" style={{ animationDelay: '0.7s' }}>
          <p className="text-sm leading-relaxed text-white/80">
            Every draft records a chapter of your thinking, from first spark to
            final polish, layered across every document you publish.
          </p>
        </div>

        {/* Bottom-right block */}
        <div
          className="hero-anim hero-fade absolute bottom-10 left-5 right-5 z-50 flex max-w-full flex-col items-start gap-4 sm:bottom-24 sm:left-auto sm:right-10 sm:max-w-[260px] sm:gap-5 md:right-14"
          style={{ animationDelay: '0.85s' }}
        >
          <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
            Move your cursor to peel back the layers — a distraction-free editor,
            a tidy library, and your words lit in acid lime.
          </p>
          <Link
            to={authStatus ? '/add-post' : '/signup'}
            className="rounded-full bg-lime px-7 py-3 text-sm font-medium text-lime-ink transition-all hover:scale-[1.03] hover:bg-lime-hover hover:shadow-lg hover:shadow-lime/30 active:scale-95 active:bg-lime-active"
          >
            Start Writing
          </Link>
        </div>
      </section>

      <Container className="pt-12">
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
      <Container className="scroll-mt-10 pt-20" >
        <div id="features" className="max-w-2xl scroll-mt-10" data-reveal>
          <p className="eyebrow">Why AppScribe</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built like a developer tool.<br />Finished like a product.
          </h2>
          <p className="mt-4 text-sm leading-7 text-ink-secondary sm:text-base">
            Every screen follows one design system — deep dark surfaces, electric
            blue actions, and acid lime reserved for the moments that matter.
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
