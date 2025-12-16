import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import './Intro.css'

// Animated counter component
const AnimatedCounter = ({ value, suffix = '', duration = 2 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [count, setCount] = React.useState(0)

  React.useEffect(() => {
    if (isInView) {
      let start = 0
      const end = parseInt(value)
      const increment = end / (duration * 60)
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCount(end)
          clearInterval(timer)
        } else {
          setCount(Math.floor(start))
        }
      }, 1000 / 60)
      return () => clearInterval(timer)
    }
  }, [isInView, value, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

// Text reveal on scroll
const RevealText = ({ children, delay = 0 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <span ref={ref} className="reveal-text-wrapper">
      <motion.span
        className="reveal-text"
        initial={{ y: '100%' }}
        animate={isInView ? { y: 0 } : {}}
        transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const Intro = () => {
  const containerRef = useRef(null)
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Parallax effects
  const titleY = useTransform(smoothProgress, [0, 1], [100, -100])
  const contentY = useTransform(smoothProgress, [0, 1], [50, -50])
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const statsRef = useRef(null)
  const isStatsInView = useInView(statsRef, { once: true, margin: '-100px' })

  return (
    <section className="intro" ref={containerRef}>
      <div className="intro-container">
        <motion.div className="intro-content" style={{ y: contentY, opacity }}>
          {/* Eyebrow with reveal */}
          <motion.p 
            className="intro-eyebrow"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6 }}
          >
            Création d'expériences numériques compétitives
          </motion.p>

          {/* Main headline with word-by-word reveal */}
          <h2 className="intro-headline">
            <span className="headline-line">
              <RevealText>À</RevealText>{' '}
              <RevealText delay={0.1}>l'intérieur</RevealText>{' '}
              <RevealText delay={0.2}>du Portfolio</RevealText>
            </span>
          </h2>

          {/* Description with line-by-line reveal */}
          <div className="intro-description">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Je suis un jeune entrepreneur passionné par le développement créatif et l'automatisation. 
              Je transforme les idées audacieuses en solutions numériques qui ont un impact réel, 
              en construisant des plateformes, des sites web et des produits qui comptent.
            </motion.p>
          </div>

          {/* CTA */}
          <motion.div
            className="intro-cta"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <motion.a 
              href="#work" 
              className="btn-arrow"
              whileHover={{ x: 10 }}
            >
              Voir les projets
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Stats with animated counters */}
        <motion.div 
          ref={statsRef}
          className="intro-stats"
          initial={{ opacity: 0, y: 40 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="stat-item">
            <span className="stat-number">
              <AnimatedCounter value="20" suffix="+" />
            </span>
            <span className="stat-label">Projets & Business</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              <AnimatedCounter value="100" suffix="k€" />
            </span>
            <span className="stat-label">CA Généré (Annuel)</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              <AnimatedCounter value="10" suffix="+" />
            </span>
            <span className="stat-label">Années d'Entrepreneuriat</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Intro
