import React, { useCallback, useState } from "react"
import { useForm } from "react-hook-form"
import { Button, Input } from ".."
import RTE from "../RTE"
import appwriteService from "../../appwrite/config"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { toast } from "sonner"
import { CircleCheck, Circle, ImagePlus, Rocket, Save } from "lucide-react"

export default function PostForm({ post }) {
  const existingFeaturedImage = post?.FeaturedImage || post?.featuredImage
  const [existingImageError, setExistingImageError] = useState(false)
  const { register, handleSubmit, watch, setValue, control, getValues, formState: { errors } } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.$id || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  })

  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.userData)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const selectedImage = watch("image")?.[0]
  const status = watch("status")
  const titleValue = watch("title") || ""
  const contentValue = watch("content") || ""
  const [selectedImagePreview, setSelectedImagePreview] = useState("")

  React.useEffect(() => {
    if (!selectedImage) {
      setSelectedImagePreview("")
      return
    }
    const previewUrl = URL.createObjectURL(selectedImage)
    setSelectedImagePreview(previewUrl)
    return () => URL.revokeObjectURL(previewUrl)
  }, [selectedImage])

  const submit = async (data) => {
    setError("")
    setIsSubmitting(true)
    try {
      const image = data.image?.[0] || null
      if (post) {
        const file = image ? await appwriteService.uploadFile(image, userData?.$id) : null
        if (file && existingFeaturedImage) {
          appwriteService.deleteFile(existingFeaturedImage)
        }
        const dbPost = await appwriteService.updatePost(post.$id, {
          ...data,
          featuredImage: file ? file.$id : undefined,
        })
        if (dbPost) {
          toast.success(data.status === 'active' ? 'Document published' : 'Draft saved')
          navigate(`/post/${dbPost.$id}`)
        }
      } else {
        if (!image) {
          throw new Error("Please select a featured image before submitting.")
        }
        const file = await appwriteService.uploadFile(image, userData?.$id)
        if (!file?.$id) {
          throw new Error("Image upload failed. Please try again.")
        }
        const dbPost = await appwriteService.createPost({
          ...data,
          featuredImage: file.$id,
          userId: userData?.$id,
        })
        if (dbPost) {
          toast.success(data.status === 'active' ? 'Document published' : 'Draft saved')
          navigate(`/post/${dbPost.$id}`)
        }
      }
    } catch (err) {
      setError(err.message || "Unable to save document. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value.trim().toLowerCase().replace(/[^a-zA-Z\d\s]+/g, "-").replace(/\s/g, "-")
    return ""
  }, [])

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true })
      }
    })
    return () => subscription.unsubscribe()
  }, [watch, slugTransform, setValue])

  const plainText = contentValue.replace(/<[^>]*>/g, ' ').trim()
  const words = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0
  const readTime = Math.max(1, Math.round(words / 200))
  const hasImage = Boolean(selectedImage || (post && existingFeaturedImage && !existingImageError))
  const checklist = [
    { done: titleValue.trim().length >= 8, label: 'A clear, specific title' },
    { done: words >= 80, label: `Body copy (${words} word${words === 1 ? '' : 's'} so far)` },
    { done: hasImage, label: 'Featured image attached' },
    { done: Boolean(getValues('slug')), label: 'URL slug generated' },
  ]
  const readyCount = checklist.filter((item) => item.done).length
  const isPublished = status === 'active'

  return (
    <form onSubmit={handleSubmit(submit)} className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.85fr)]">
      {/* ------- Writing canvas ------- */}
      <div className="panel p-5 sm:p-7">
        {error && (
          <div className="mb-5 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200" role="alert">
            {error}
          </div>
        )}
        <div className="space-y-5">
          <div>
            <Input
              label="Title"
              placeholder="Write a strong headline…"
              className="h-14 text-lg font-semibold tracking-tight placeholder:font-normal"
              {...register("title", { required: true })}
            />
            {errors.title && <p className="mt-2 text-sm text-rose-300">Title is required.</p>}
          </div>
          <div>
            <Input
              label="Slug"
              placeholder="Auto-generated from the title"
              className="font-mono text-[13px] text-ink-secondary"
              {...register("slug", { required: true })}
              onInput={(e) => {
                setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true })
              }}
            />
            {errors.slug && <p className="mt-2 text-sm text-rose-300">Slug is required.</p>}
            <p className="mt-2 font-mono text-xs text-ink-muted">
              app-scribe-dns.vercel.app/post/{getValues('slug') || 'your-slug'}
            </p>
          </div>
          <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-ink-muted">
            <span>{words.toLocaleString('en-IN')} words</span>
            <span>≈ {readTime} min read</span>
            <span className="inline-flex items-center gap-2">
              <span className={isPublished ? 'h-[7px] w-[7px] rounded-[2px] bg-lime shadow-[0_0_10px_rgba(198,241,53,0.7)]' : 'h-[7px] w-[7px] rounded-[2px] bg-ink-muted'} aria-hidden="true" />
              {isPublished ? 'Will publish live' : 'Saved as draft'}
            </span>
          </div>
        </div>
      </div>

      {/* ------- Publish panel ------- */}
      <div className="space-y-5 lg:sticky lg:top-6">
        <div className="panel-elevated p-5">
          <p className="mono-label">Publishing</p>

          <div className="mt-4 grid grid-cols-2 gap-1 rounded-xl border border-line bg-midnight p-1" role="radiogroup" aria-label="Document status">
            {[
              { value: 'active', label: 'Published' },
              { value: 'inactive', label: 'Draft' },
            ].map((option) => {
              const selected = status === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setValue('status', option.value, { shouldValidate: true })}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    selected
                      ? option.value === 'active'
                        ? 'bg-cobalt text-white shadow-cobalt'
                        : 'bg-surface-elevated text-ink shadow-[inset_0_0_0_1px_#292F3B]'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
          <input type="hidden" {...register("status", { required: true })} />
          <p className="mt-3 text-[13px] leading-5 text-ink-muted">
            {isPublished
              ? 'Published documents appear on the dashboard and are readable by anyone.'
              : 'Drafts stay in your library until you flip them to Published.'}
          </p>

          <div className="mt-5">
            <Input
              label="Featured image"
              type="file"
              className="cursor-pointer file:mr-3 file:rounded-lg file:bg-cobalt-surface file:px-3 file:py-1 file:text-[#9DBEFF]"
              accept="image/png, image/jpg, image/jpeg, image/gif"
              {...register("image", { required: !post })}
            />
            {errors.image && <p className="mt-2 text-sm text-rose-300">Featured image is required.</p>}
          </div>

          {selectedImagePreview ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-line">
              <img src={selectedImagePreview} alt="Selected featured preview" className="h-[190px] w-full object-cover" />
            </div>
          ) : post && existingFeaturedImage && !existingImageError ? (
            <div className="mt-4 overflow-hidden rounded-xl border border-line">
              <img
                src={appwriteService.getFileView(existingFeaturedImage)}
                alt={post.title}
                className="max-h-[210px] w-full object-cover"
                onError={() => setExistingImageError(true)}
              />
            </div>
          ) : (
            <div className="mt-4 flex h-[120px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-midnight/50 text-ink-muted">
              <ImagePlus className="h-5 w-5 text-cobalt-soft" />
              <p className="px-4 text-center text-xs leading-5">A wide image (16:10) looks best on cards and the reading page.</p>
            </div>
          )}
          {post && existingFeaturedImage && existingImageError && (
            <p className="mt-3 text-sm text-rose-300">Existing image could not be loaded.</p>
          )}

          <Button
            type="submit"
            variant={isPublished ? 'lime' : 'default'}
            size="lg"
            className="mt-6 w-full"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? 'Saving…'
              : isPublished
                ? <><Rocket className="h-4 w-4" /> {post ? 'Update & publish' : 'Publish document'}</>
                : <><Save className="h-4 w-4" /> Save draft</>}
          </Button>
        </div>

        <div className="panel p-5">
          <div className="flex items-center justify-between">
            <p className="mono-label">Ready check</p>
            <span className="font-mono text-xs text-cobalt-soft">{readyCount}/{checklist.length}</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-elevated" aria-hidden="true">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cobalt to-lime transition-all duration-500"
              style={{ width: `${(readyCount / checklist.length) * 100}%` }}
            />
          </div>
          <ul className="mt-4 space-y-2.5">
            {checklist.map((item) => (
              <li key={item.label} className="flex items-center gap-2.5 text-sm">
                {item.done
                  ? <CircleCheck className="h-4 w-4 flex-none text-lime" />
                  : <Circle className="h-4 w-4 flex-none text-ink-muted" />}
                <span className={item.done ? 'text-ink' : 'text-ink-secondary'}>{item.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-line pt-4 text-[13px] leading-5 text-ink-muted">
            Tip: headings, short paragraphs and one strong image carry a post further
            than length alone.
          </p>
        </div>
      </div>
    </form>
  )
}
