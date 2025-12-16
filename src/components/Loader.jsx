import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Loader.css'

// Particle effect
const Particle = ({ delay, index }) => {
  return (
    <motion.div
      className="particle"
      initial={{ 
        opacity: 0,
        scale: 0,
        x: 0,
        y: 0
      }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
      }}
      transition={{
        duration: 2,
        delay: delay + index * 0.1,
        repeat: Infinity,
        ease: 'easeOut'
      }}
    />
  )
}

const Loader = () => {
  const [progress, setProgress] = useState(0)
  const [showContent, setShowContent] = useState(false)
  
  // Progress animation
  useEffect(() => {
    let startTime = Date.now()
    const duration = 2500

    const animate = () => {
      const now = Date.now()
      const elapsed = now - startTime
      const progressValue = Math.min(elapsed / duration, 1)
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progressValue, 3)
      setProgress(eased * 100)

      if (progressValue < 1) {
        requestAnimationFrame(animate)
      } else {
        setProgress(100)
        setTimeout(() => setShowContent(true), 300)
      }
    }

    requestAnimationFrame(animate)
  }, [])

  return (
    <motion.div
      className="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Background gradient animation */}
      <motion.div
        className="loader-bg-gradient"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'linear'
        }}
      />

      {/* Particles */}
      <div className="particles-container">
        {Array.from({ length: 12 }).map((_, i) => (
          <Particle key={i} delay={0.5} index={i} />
        ))}
      </div>

      <div className="loader-content">
        {/* Logo/Icon */}
        <motion.div
          className="loader-logo"
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ 
            duration: 0.8, 
            delay: 0.1,
            ease: [0.34, 1.56, 0.64, 1] // Back ease out
          }}
        >
          <svg width="80" height="80" viewBox="0 0 60 60" fill="none">
            <motion.path
              d="M30 6L37.5 19.5L52.5 21.75L41.25 33L43.5 48L30 40.5L16.5 48L18.75 33L7.5 21.75L22.5 19.5L30 6Z"
              fill="currentColor"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </svg>
          <motion.div
            className="logo-glow"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0.7, 0.4]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </motion.div>

        {/* Brand name */}
        <motion.p
          className="loader-brand"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Portfolio Studio
        </motion.p>

        {/* Progress bar with percentage */}
        <motion.div 
          className="loader-progress-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="loader-bar-container">
            <motion.div
              className="loader-bar"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: progress / 100 }}
              transition={{ 
                duration: 0.1,
                ease: 'linear'
              }}
            />
            <motion.div
              className="loader-bar-shine"
              animate={{
                x: ['-100%', '200%']
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
                repeatDelay: 0.5
              }}
            />
          </div>
          
          <motion.span 
            className="loader-percentage"
            key={Math.floor(progress)}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            {Math.floor(progress)}%
          </motion.span>
        </motion.div>

        {/* Loading text */}
        <motion.p
          className="loader-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Chargement
          </motion.span>
        </motion.p>
      </div>

      {/* Fade out overlay */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            className="loader-fade-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default Loader
