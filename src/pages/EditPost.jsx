import React, { useEffect, useState } from 'react'
import { Container, PageLoader } from '../components'
import PostForm from '../components/post-form/PostForm'
import appwriteService from "../appwrite/config"
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '../components/ui/badge'

function EditPost() {
  const [post, setPost] = useState(null)
  const { slug } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((result) => {
        if (result) setPost(result)
        else navigate('/all-posts')
      })
    } else {
      navigate('/')
    }
  }, [slug, navigate])

  if (!post) return <PageLoader />

  const isPublished = post.status !== 'inactive'

  return (
    <motion.div
      className="pb-20 pt-10 sm:pt-14"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        <div className="mb-9 max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">Edit document</p>
            <Badge variant={isPublished ? 'lime' : 'outline'}>
              {isPublished ? '● Published' : '○ Draft'}
            </Badge>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">Refine before it ships.</h1>
          <p className="mt-4 text-sm leading-7 text-ink-secondary sm:text-base">
            Tighten the headline, sharpen the opening paragraph, or swap the featured
            image — changes go live the moment you update.
          </p>
        </div>
        <PostForm post={post} />
      </Container>
    </motion.div>
  )
}

export default EditPost
