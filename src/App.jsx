import React, { useState, useEffect, Suspense } from 'react'
import { useDispatch } from 'react-redux'
import './App.css'
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { Footer, Header, PageLoader } from './components'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useLenis } from './hooks/useLenis'
import { useGlobalReveal } from './hooks/useGlobalReveal'
import { Toaster } from './components/ui/sonner'
import { ScrollTrigger } from './lib/gsap'
import { scrollToTop } from './lib/lenis'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()
  const location = useLocation()

  useLenis()
  useGlobalReveal(location.pathname)

  useEffect(() => {
    scrollToTop()
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [location.pathname])

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login({ userData }))
        } else {
          dispatch(logout())
        }
      })
      .finally(() => setLoading(false))
  }, [dispatch])

  if (loading) {
    return (
      <div className="app-shell min-h-screen">
        <PageLoader />
      </div>
    )
  }

  return (
    <div className="app-shell min-h-screen">
      <Header />
      <div className="flex min-h-screen flex-col transition-[padding] duration-300 lg:pl-[var(--sidebar-w,264px)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={location.pathname}
            className="page-transition-layer w-full flex-1"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
      <Toaster />
    </div>
  )
}

export default App
