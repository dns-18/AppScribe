import React, { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import appwriteService from "../appwrite/config"
import { Button, Container, PageLoader, PostCard } from "../components"
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle,
} from "../components/ui/dialog"
import { Badge } from "../components/ui/badge"
import parse from "html-react-parser"
import { pickCover } from "../lib/covers"
import { useSelector } from "react-redux"
import { motion } from 'framer-motion'
import { gsap } from "../lib/gsap"
import { CalendarDays, Clock, Pencil, Trash2, ArrowLeft, PenLine } from "lucide-react"
import { toast } from "sonner"

export default function Post() {
  const [post, setPost] = useState(null)
  const [related, setRelated] = useState([])
  const [imageError, setImageError] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const progressRef = useRef(null)
  const { slug } = useParams()
  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.userData)

  const postUserId = post?.UserId || post?.userId
  const isAuthor = post && userData ? postUserId === userData.$id || !postUserId : false
  const featuredImage = post?.FeaturedImage || post?.featuredImage
  const isPublished = post?.status !== 'inactive'

  useEffect(() => {
    setImageError(false)
    setPost(null)
    if (slug) {
      appwriteService.getPost(slug).then((result) => {
        if (result) setPost(result)
        else navigate("/")
      })
      appwriteService.getPosts().then((result) => {
        if (result) {
          setRelated(result.documents.filter((doc) => doc.$id !== slug).slice(0, 3))
        }
      })
    } else navigate("/")
  }, [slug, navigate])

  useLayoutEffect(() => {
    if (!post || !progressRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      })
    })
    return () => ctx.revert()
  }, [post?.$id])

  if (!post) return <PageLoader />

  const formattedDate = post.$createdAt
    ? new Date(post.$createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : null
  const updatedDate = post.$updatedAt && post.$updatedAt !== post.$createdAt
    ? new Date(post.$updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : null

  const words = post.content
    ? post.content.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length
    : 0
  const readTime = words ? `${Math.max(1, Math.round(words / 200))} min read` : null

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        if (featuredImage) appwriteService.deleteFile(featuredImage)
        toast.success('Document deleted')
        navigate("/all-posts")
      } else {
        toast.error('Could not delete this document.')
      }
    })
  }

  return (
    <motion.div
      className="pb-20 pt-8 sm:pt-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={progressRef}
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-cobalt via-cobalt-soft to-lime"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
      <Container>
        <Link to="/all-posts" className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink">
          <ArrowLeft className="h-4 w-4" /> Back to library
        </Link>

        {/* Header */}
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <Badge variant={isPublished ? 'lime' : 'outline'}>
              {isPublished ? '● Published' : '○ Draft'}
            </Badge>
            {readTime && <span className="mono-label">{readTime}</span>}
          </div>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-secondary">
            {formattedDate && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-cobalt-soft" /> {formattedDate}
              </span>
            )}
            {updatedDate && <span className="text-ink-muted">Updated {updatedDate}</span>}
            {words > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-cobalt-soft" /> {words.toLocaleString('en-IN')} words
              </span>
            )}
          </div>
          {isAuthor && (
            <div className="mt-7 flex justify-center gap-3">
              <Button asChild>
                <Link to={`/edit-post/${post.$id}`}><Pencil className="h-4 w-4" /> Edit document</Link>
              </Button>
              <Button variant="outline" className="border-rose-500/40 text-rose-300 hover:bg-rose-950/40 hover:text-rose-200" onClick={() => setConfirmOpen(true)}>
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          )}
        </div>

        {/* Cover */}
        <div className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-line shadow-panel">
          {featuredImage && !imageError ? (
            <img
              src={appwriteService.getFileView(featuredImage)}
              alt={post.title}
              className="max-h-[560px] w-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : (
            <img src={pickCover(post.$id || post.title || '')} alt="" className="h-[320px] w-full object-cover sm:h-[400px]" />
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-midnight/60 to-transparent" aria-hidden="true" />
        </div>

        {/* Article */}
        <article className="panel mx-auto mt-8 max-w-3xl px-6 py-9 sm:px-10 sm:py-11">
          <div className="browser-css">{parse(post.content || '')}</div>
          <div className="mt-10 flex items-center gap-3 border-t border-line pt-6">
            <span className="lime-dot" aria-hidden="true" />
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Published with AppScribe
            </p>
          </div>
        </article>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Keep reading</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">More from the library</h2>
              </div>
              <Button asChild variant="outline">
                <Link to="/all-posts">All documents</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((doc) => (
                <PostCard key={doc.$id} {...doc} />
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className="panel-blue relative mt-16 overflow-hidden px-6 py-12 text-center sm:px-10">
          <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <h2 className="mx-auto max-w-xl text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Have something worth publishing?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ink-secondary">
              Open the editor and put your own piece in the library — it takes minutes,
              not a CMS migration.
            </p>
            <Button asChild size="lg" variant="lime" className="mt-7">
              <Link to={userData ? '/add-post' : '/signup'}>
                <PenLine className="h-4 w-4" /> {userData ? 'Create new document' : 'Start writing free'}
              </Link>
            </Button>
          </div>
        </div>

        <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete this document?</DialogTitle>
              <DialogDescription>
                {`This permanently deletes "${post.title}" and cannot be undone.`}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
              <Button
                variant="destructive"
                onClick={() => { setConfirmOpen(false); deletePost() }}
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Container>
    </motion.div>
  )
}
