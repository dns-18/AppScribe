import React, { useState } from 'react'
import appwriteService from "../appwrite/config"
import { Link, useNavigate } from 'react-router-dom'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle,
} from './ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from './ui/dropdown-menu'
import { CalendarDays, Clock, MoreHorizontal, Pencil, Trash2, ArrowUpRight } from 'lucide-react'
import { pickCover } from '../lib/covers'

function PostCard({ $id, title, featuredImage, FeaturedImage, $createdAt, $updatedAt, content, status, canManage = false, onDelete, featured = false }) {
  const navigate = useNavigate()
  const imageId = FeaturedImage || featuredImage
  const [imageError, setImageError] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)

  const isPublished = status !== 'inactive'
  const dateValue = $updatedAt || $createdAt
  const formattedDate = dateValue
    ? new Date(dateValue).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : null

  const plainText = content ? content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : ''
  const excerpt = plainText.length > 130 ? `${plainText.slice(0, 130).trimEnd()}…` : plainText
  const words = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0
  const readTime = words ? `${Math.max(1, Math.round(words / 200))} min read` : null

  return (
    <article className="panel group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/60 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_0_1px_rgba(37,99,235,0.25)]">
      <div className="relative overflow-hidden">
        <Link to={`/post/${$id}`} className="block" aria-label={title}>
          <div className={`bg-cobalt-surface ${featured ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}>
            {imageId && !imageError ? (
              <img
                src={appwriteService.getFileView(imageId)}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                onError={() => setImageError(true)}
              />
            ) : (
              <img src={pickCover($id || title || '')} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-midnight/70 to-transparent" />
        </Link>

        <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
          <Badge variant={isPublished ? 'lime' : 'outline'} className="bg-midnight/70 backdrop-blur">
            {isPublished ? '● Published' : '○ Draft'}
          </Badge>
          {featured && <Badge className="bg-midnight/70 backdrop-blur">Featured</Badge>}
        </div>

        {canManage && (
          <div className="absolute right-3.5 top-3.5">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={`Actions for ${title}`}
                  className="h-9 w-9 rounded-lg border border-line bg-midnight/70 text-ink backdrop-blur hover:bg-surface-elevated">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44 border-line bg-surface-elevated">
                <DropdownMenuItem onClick={() => navigate(`/post/${$id}`)} className="text-ink-secondary">
                  <ArrowUpRight className="h-4 w-4" /> Open
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate(`/edit-post/${$id}`)} className="text-ink-secondary">
                  <Pencil className="h-4 w-4" /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setConfirmOpen(true)} className="text-rose-300 focus:bg-rose-950/50 focus:text-rose-200">
                  <Trash2 className="h-4 w-4" /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <Link to={`/post/${$id}`}>
          <h2 className={`font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-white ${featured ? 'line-clamp-2 text-2xl' : 'line-clamp-2 text-[17px]'}`}>
            {title}
          </h2>
        </Link>
        {excerpt && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-ink-secondary">{excerpt}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
          {formattedDate && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-cobalt-soft" /> {formattedDate}
            </span>
          )}
          {readTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-cobalt-soft" /> {readTime}
            </span>
          )}
          <span className="ml-auto inline-flex items-center gap-1 text-cobalt-soft opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Read <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this document?</DialogTitle>
            <DialogDescription>
              {`This permanently deletes "${title}" and cannot be undone.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={() => { setConfirmOpen(false); onDelete?.() }}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  )
}

export default PostCard
