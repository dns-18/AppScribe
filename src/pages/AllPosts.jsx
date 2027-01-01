import React, { useState, useEffect, useMemo, useRef } from 'react'
import { Container, PostCard, Button } from '../components'
import appwriteService from "../appwrite/config"
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { PenLine, Search, SearchX, X, ArrowUpDown, FileText, CircleCheck, FileClock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Skeleton } from '../components/ui/skeleton'
import { Input } from '../components/ui/input'
import { LibraryFigure } from '../components/Figures'
import { toast } from 'sonner'

const FILTERS = [
  { id: 'all', label: 'All documents' },
  { id: 'published', label: 'Published' },
  { id: 'drafts', label: 'Drafts' },
  { id: 'mine', label: 'Mine' },
]

const SORTS = [
  { id: 'newest', label: 'Newest first' },
  { id: 'oldest', label: 'Oldest first' },
  { id: 'title', label: 'Title A–Z' },
  { id: 'longest', label: 'Longest read' },
]

function wordCount(post) {
  if (!post.content) return 0
  return post.content.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length
}

function AllPosts() {
  const [posts, setPosts] = useState([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('newest')
  const [loading, setLoading] = useState(true)
  const userData = useSelector((state) => state.auth.userData)
  const pageRef = useRef(null)

  useScrollReveal(pageRef, [posts.length, filter, sort])

  useEffect(() => {
    appwriteService.getPosts([]).then((result) => {
      if (result) setPosts(result.documents)
    }).finally(() => setLoading(false))
  }, [])

  const canManagePost = (post) => {
    if (!userData) return false
    const postUserId = post.UserId || post.userId
    return postUserId === userData.$id || !postUserId
  }

  const deletePost = async (post) => {
    const featuredImage = post.FeaturedImage || post.featuredImage
    const status = await appwriteService.deletePost(post.$id)
    if (status) {
      if (featuredImage) await appwriteService.deleteFile(featuredImage)
      setPosts((current) => current.filter((item) => item.$id !== post.$id))
      toast.success('Document deleted')
    } else {
      toast.error('Could not delete this document. Please try again.')
    }
  }

  const counts = useMemo(() => ({
    all: posts.length,
    published: posts.filter((p) => p.status !== 'inactive').length,
    drafts: posts.filter((p) => p.status === 'inactive').length,
    mine: posts.filter((p) => canManagePost(p)).length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [posts, userData])

  const visiblePosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = posts.filter((post) => {
      if (filter === 'published' && post.status === 'inactive') return false
      if (filter === 'drafts' && post.status !== 'inactive') return false
      if (filter === 'mine' && !canManagePost(post)) return false
      if (!q) return true
      const title = (post.title || '').toLowerCase()
      const text = post.content ? post.content.replace(/<[^>]*>/g, ' ').toLowerCase() : ''
      return title.includes(q) || text.includes(q)
    })
    list = [...list].sort((a, b) => {
      if (sort === 'oldest') return new Date(a.$createdAt) - new Date(b.$createdAt)
      if (sort === 'title') return (a.title || '').localeCompare(b.title || '')
      if (sort === 'longest') return wordCount(b) - wordCount(a)
      return new Date(b.$updatedAt || b.$createdAt) - new Date(a.$updatedAt || a.$createdAt)
    })
    return list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [posts, query, filter, sort, userData])

  const stats = [
    { icon: FileText, label: 'Total', value: counts.all },
    { icon: CircleCheck, label: 'Published', value: counts.published, lime: true },
    { icon: FileClock, label: 'Drafts', value: counts.drafts },
  ]

  return (
    <motion.div
      ref={pageRef}
      className="w-full pb-20 pt-10 sm:pt-14"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Document library</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              {userData ? 'Every document, one desk.' : 'Browse the library.'}
            </h1>
            <p className="mt-4 text-sm leading-7 text-ink-secondary sm:text-base">
              {userData
                ? 'Search, filter and sort everything you have written. Published pieces are live for readers; drafts wait quietly until you are ready.'
                : 'Read the latest writing from AppScribe. Sign in to publish your own documents and manage drafts.'}
            </p>
          </div>
          {userData && (
            <Button asChild size="lg">
              <Link to="/add-post"><PenLine className="h-4 w-4" /> Create new document</Link>
            </Button>
          )}
        </div>

        {/* Stats strip */}
        {!loading && posts.length > 0 && (
          <div className="mt-8 grid grid-cols-3 gap-4" data-reveal>
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="panel flex items-center gap-4 p-4 sm:p-5">
                  <div className="hidden h-10 w-10 flex-none items-center justify-center rounded-xl border border-cobalt/40 bg-cobalt-surface sm:flex">
                    <Icon className={`h-5 w-5 ${stat.lime ? 'text-lime' : 'text-silver'}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold tracking-tight text-ink">{stat.value}</p>
                    <p className="mono-label">{stat.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Search + filters + sort */}
        {!loading && posts.length > 0 && (
          <div className="mt-8 space-y-4" data-reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <Input
                  type="search"
                  autoComplete="off"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={(event) => { if (event.key === 'Escape' && query) setQuery('') }}
                  placeholder="Search documents by title or keyword…"
                  className="pl-11"
                  aria-label="Search documents"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-muted hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <label className="relative inline-flex items-center">
                <ArrowUpDown className="pointer-events-none absolute left-3.5 h-4 w-4 text-ink-muted" />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="Sort documents"
                  className="h-11 cursor-pointer appearance-none rounded-xl border border-line bg-[#090B0F] pl-10 pr-8 text-sm text-ink transition-colors hover:border-cobalt/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt/40"
                >
                  {SORTS.map((option) => (
                    <option key={option.id} value={option.id}>{option.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter documents">
              {FILTERS.filter((f) => f.id !== 'mine' || userData).map((f) => {
                const active = filter === f.id
                return (
                  <button
                    key={f.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'border-cobalt bg-cobalt text-white shadow-cobalt'
                        : 'border-line bg-surface text-ink-secondary hover:border-cobalt/50 hover:text-ink'
                    }`}
                  >
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />}
                    {f.label}
                    <span className={`font-mono text-xs ${active ? 'text-white/80' : 'text-ink-muted'}`}>
                      {counts[f.id]}
                    </span>
                  </button>
                )
              })}
              <p className="ml-auto text-sm text-ink-muted" aria-live="polite">
                {query
                  ? `${visiblePosts.length} ${visiblePosts.length === 1 ? 'result' : 'results'} for “${query}”`
                  : `Showing ${visiblePosts.length} of ${posts.length}`}
              </p>
            </div>
          </div>
        )}

        {/* Body states */}
        {loading ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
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
        ) : posts.length === 0 ? (
          <div className="panel mt-10 px-6 py-14 text-center">
            <LibraryFigure className="mx-auto w-full max-w-sm" />
            <h2 className="mt-6 text-xl font-semibold text-ink">No documents yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              {userData
                ? 'Your library is empty. Publish your first document and it will live here, ready to share.'
                : 'Nothing has been published yet. Create an account and write the first piece.'}
            </p>
            <Button asChild className="mt-6">
              <Link to={userData ? '/add-post' : '/signup'}>
                <PenLine className="h-4 w-4" /> {userData ? 'Create document' : 'Start writing'}
              </Link>
            </Button>
          </div>
        ) : visiblePosts.length === 0 ? (
          <div className="panel mt-10 px-6 py-14 text-center">
            <SearchX className="mx-auto h-10 w-10 text-ink-muted" />
            <h2 className="mt-5 text-xl font-semibold text-ink">Nothing matches that view</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              Try a different keyword, or clear the search and filters to see the whole library again.
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => { setQuery(''); setFilter('all') }}
            >
              <X className="h-4 w-4" /> Clear search & filters
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visiblePosts.map((post) => (
              <div key={post.$id} data-reveal>
                <PostCard
                  {...post}
                  canManage={canManagePost(post)}
                  onDelete={() => deletePost(post)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Library guide */}
        {!loading && posts.length > 0 && (
          <div className="panel mt-14 grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center" data-reveal>
            <div>
              <p className="eyebrow">How the library works</p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink">Published is public. Drafts are yours.</h2>
              <div className="mt-5 space-y-4 text-sm leading-6 text-ink-secondary">
                <p>
                  <span className="font-medium text-lime">● Published</span> documents appear on the
                  dashboard and can be read by anyone with the link.
                </p>
                <p>
                  <span className="font-medium text-ink">○ Drafts</span> stay in your library while
                  you refine them — flip the status in the editor whenever a piece is ready.
                </p>
                <p>
                  Only the author sees edit and delete actions, enforced by Appwrite
                  document permissions on the backend.
                </p>
              </div>
            </div>
            <LibraryFigure className="w-full" />
          </div>
        )}
      </Container>
    </motion.div>
  )
}

export default AllPosts
