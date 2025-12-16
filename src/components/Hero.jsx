import React, { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'
import './Hero.css'

const AnimatedText = ({ children, delay = 0 }) => {
  const words = children.split(' ')
  
  return (
    <span className="animated-text">
      {words.map((word, index) => (
        <span key={index} className="word-wrapper">
          <motion.span
            className="word"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: delay + index * 0.1,
              ease: [0.25, 0.1, 0.25, 1]
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// Rotating text component
const RotatingText = ({ texts, delay = 2000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length)
    }, delay)

    return () => clearInterval(interval)
  }, [texts.length, delay])

  return (
    <span className="rotating-text">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="rotating-text-content"
        >
          {texts[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const Hero = ({ onShowreelClick }) => {
  const { language } = useLanguage()
  const t = translations[language].hero
  const ref = useRef(null)
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  const opacity = useTransform(smoothProgress, [0, 0.4], [1, 0])
  const scale = useTransform(smoothProgress, [0, 0.4], [1, 0.9])
  const y = useTransform(smoothProgress, [0, 0.4], [0, 150])
  const textY = useTransform(smoothProgress, [0, 0.3], [0, -50])

  // Title parallax - left and right
  const titleLeftX = useTransform(smoothProgress, [0, 0.5], [0, -100])
  const titleRightX = useTransform(smoothProgress, [0, 0.5], [0, 100])

  // Rotating titles
  const rotatingTitles = language === 'fr' 
    ? ['Young Entrepreneur', 'Young Visionnaire', 'Développeur Créatif', 'Innovateur']
    : ['Young Entrepreneur', 'Young Visionary', 'Creative Developer', 'Innovator']

  return (
    <section id="home" className="hero" ref={ref}>
      {/* Background gradient that moves with scroll */}
      <motion.div
        className="hero-gradient"
        style={{
          opacity: useTransform(smoothProgress, [0, 0.5], [1, 0]),
          scale: useTransform(smoothProgress, [0, 0.5], [1, 1.5])
        }}
      />

      <motion.div
        className="hero-content"
        style={{ opacity, scale, y }}
      >
        <motion.h1
          className="hero-name"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.8, delay: 0.2 }}
        >
          {t.eyebrow}
        </motion.h1>
        
        <div className="hero-headline">
          <motion.div 
            className="hero-headline-line hero-headline-gradient"
            style={{ x: titleRightX }}
          >
            <RotatingText texts={rotatingTitles} delay={3000} />
          </motion.div>
        </div>

        <motion.p
          className="hero-scroll-text"
          style={{ y: textY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {t.scrollText}
        </motion.p>
      </motion.div>

      <motion.div
        className="hero-scroll-indicator"
        style={{ opacity: useTransform(smoothProgress, [0, 0.2], [1, 0]) }}
      >
        <motion.div
          className="scroll-line"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        />
      </motion.div>
    </section>
  )
}

export default Hero
