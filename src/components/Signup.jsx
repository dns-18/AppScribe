import React, { useState } from 'react'
import authService from '../appwrite/auth'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../store/authSlice'
import { Button, Input } from './index.js'
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { UserPlus } from 'lucide-react'
import AuthShell from './AuthShell'

function Signup() {
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const dispatch = useDispatch()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const create = async (data) => {
    setError("")
    try {
      const userData = await authService.createAccount(data)
      if (userData) {
        const currentUser = await authService.getCurrentUser()
        if (currentUser) dispatch(login({ userData: currentUser }))
        toast.success('Account created — welcome to AppScribe')
        navigate("/")
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <AuthShell
        eyebrow="Get started"
        title="Create your account"
        subtitle={<>Already have an account?{' '}
          <Link to="/login" className="font-medium text-cobalt-soft hover:underline hover:underline-offset-4">Sign in</Link>
        </>}
      >
        {error && (
          <div className="mb-5 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-center text-sm text-rose-200" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit(create)}>
          <div className="space-y-5">
            <div>
              <Input
                label="Full name"
                placeholder="Enter your full name"
                autoComplete="name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && <p className="mt-2 text-sm text-rose-300">{errors.name.message}</p>}
            </div>
            <div>
              <Input
                label="Email"
                placeholder="Enter your email"
                type="email"
                autoComplete="email"
                {...register("email", {
                  required: "Email is required",
                  validate: {
                    matchPattern: (value) =>
                      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                      "Enter a valid email address",
                  },
                })}
              />
              {errors.email && <p className="mt-2 text-sm text-rose-300">{errors.email.message}</p>}
            </div>
            <div>
              <Input
                label="Password"
                type="password"
                placeholder="Choose a password"
                autoComplete="new-password"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && <p className="mt-2 text-sm text-rose-300">{errors.password.message}</p>}
            </div>
            <Button type="submit" size="lg" variant="lime" className="w-full" disabled={isSubmitting}>
              <UserPlus className="h-4 w-4" /> {isSubmitting ? 'Creating account…' : 'Create account'}
            </Button>
            <p className="text-center font-mono text-xs text-ink-muted">
              Free to start · publish in minutes
            </p>
          </div>
        </form>
      </AuthShell>
    </motion.div>
  )
}

export default Signup
