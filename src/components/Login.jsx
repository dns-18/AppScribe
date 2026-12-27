import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import { Button, Input } from "./index"
import { useDispatch } from "react-redux"
import authService from "../appwrite/auth"
import { useForm } from "react-hook-form"
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { LogIn } from 'lucide-react'
import AuthShell from './AuthShell'

function Login() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const [error, setError] = useState("")

  const login = async (data) => {
    setError("")
    try {
      const session = await authService.login(data)
      if (session) {
        const userData = await authService.getCurrentUser()
        if (userData) dispatch(authLogin({ userData }))
        toast.success('Welcome back')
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
        eyebrow="Welcome back"
        title="Sign in to your desk"
        subtitle={<>Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-medium text-cobalt-soft hover:underline hover:underline-offset-4">Sign up</Link>
        </>}
      >
        {error && (
          <div className="mb-5 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-center text-sm text-rose-200" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit(login)}>
          <div className="space-y-5">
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
                placeholder="Enter your password"
                autoComplete="current-password"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && <p className="mt-2 text-sm text-rose-300">{errors.password.message}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              <LogIn className="h-4 w-4" /> {isSubmitting ? 'Signing in…' : 'Sign in'}
            </Button>
            <p className="text-center font-mono text-xs text-ink-muted">
              Secured by Appwrite · your session stays yours
            </p>
          </div>
        </form>
      </AuthShell>
    </motion.div>
  )
}

export default Login
