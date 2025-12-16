import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import './About.css'

// Character by character reveal
const CharacterReveal = ({ text, className, delay = 0 }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const characters = text.split('')

  return (
    <span ref={ref} className={className}>
      {characters.map((char, i) => (
        <motion.span
          key={i}
          className="char"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.4,
            delay: delay + i * 0.02,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  )
}

const About = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const textRef = useRef(null)
  const isTextInView = useInView(textRef, { once: true, margin: '-100px' })

  const ctaRef = useRef(null)
  const isCtaInView = useInView(ctaRef, { once: true, margin: '-50px' })

  return (
    <section id="about" className="about" ref={containerRef}>
      <div className="container-large">
        <motion.div className="about-content" style={{ y, opacity }}>
          {/* Eyebrow */}
          <motion.p 
            className="section-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            À propos
          </motion.p>

          {/* Main text with character reveal */}
          <div ref={textRef} className="about-text">
            <p className="about-headline">
              <CharacterReveal 
                text="Je suis un jeune entrepreneur, développeur créatif et spécialiste en automatisation passionné par la création de solutions innovantes."
                delay={0}
              />
            </p>
            
            <motion.p 
              className="about-description"
              initial={{ opacity: 0, y: 30 }}
              animate={isTextInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              Avec une expertise en automatisation de workflows, développement e-commerce, technologie blockchain 
              et plateformes SaaS, je donne vie aux idées grâce au code et à la créativité. Des workflows d'automatisation n8n 
              aux boutiques Shopify, des plateformes crypto aux systèmes éducatifs, je me consacre à 
              créer des solutions qui ont un impact réel. Chaque projet est une opportunité de repousser les limites 
              et d'offrir l'excellence.
            </motion.p>
          </div>

          {/* CTA */}
          <motion.div
            ref={ctaRef}
            className="about-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.a 
              href="#contact" 
              className="btn-primary-dark"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Découvrir Mon Travail
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
