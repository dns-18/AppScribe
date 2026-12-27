import { Container } from '../components'
import PostForm from '../components/post-form/PostForm'
import { motion } from 'framer-motion'

function AddPost() {
  return (
    <motion.div
      className="pb-20 pt-10 sm:pt-14"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Container>
        <div className="mb-9 max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="lime-dot" aria-hidden="true" />
            <p className="eyebrow">New document</p>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">Start with a blank page.</h1>
          <p className="mt-4 text-sm leading-7 text-ink-secondary sm:text-base">
            Give it a title people would click, write like you are explaining it to one
            smart friend, and publish when the ready check turns lime.
          </p>
        </div>
        <PostForm />
      </Container>
    </motion.div>
  )
}

export default AddPost
