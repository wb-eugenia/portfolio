import React, { useState, useEffect, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LanguageProvider } from './contexts/LanguageContext'
import Loader from './components/Loader'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Intro from './components/Intro'
// Lazy load heavy components
const Work = lazy(() => import('./components/Work'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))
const ShowreelModal = lazy(() => import('./components/ShowreelModal'))
import './App.css'

// Skeleton loader component
const ComponentSkeleton = () => (
  <div style={{ minHeight: '400px', background: '#000' }} aria-hidden="true" />
)

function App() {
  const [loading, setLoading] = useState(true)
  const [showShowreel, setShowShowreel] = useState(false)
  const [isProjectOpen, setIsProjectOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2800) // Slightly longer to allow all animations to complete
    return () => clearTimeout(timer)
  }, [])

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <LanguageProvider>
      <div className="App">
        <AnimatePresence>
          {loading && <Loader />}
        </AnimatePresence>
        
        {!loading && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={prefersReducedMotion ? false : { opacity: 1 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
          >
            <a href="#main-content" className="skip-link">Aller au contenu principal</a>
            <Navigation />
            <main id="main-content" role="main">
              <Hero onShowreelClick={() => setShowShowreel(true)} />
              <Intro />
              <Suspense fallback={<ComponentSkeleton />}>
                <Skills isPaused={isProjectOpen} />
              </Suspense>
              <Suspense fallback={<ComponentSkeleton />}>
                <Work onProjectOpen={() => setIsProjectOpen(true)} onProjectClose={() => setIsProjectOpen(false)} />
              </Suspense>
              {/* <Testimonials /> */}
              <Suspense fallback={<ComponentSkeleton />}>
                <Contact />
              </Suspense>
            </main>
            
            <Suspense fallback={null}>
              <ShowreelModal 
                isOpen={showShowreel} 
                onClose={() => setShowShowreel(false)} 
              />
            </Suspense>
          </motion.div>
        )}
      </div>
    </LanguageProvider>
  )
}

export default App
