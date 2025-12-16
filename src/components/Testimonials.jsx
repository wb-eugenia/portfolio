import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion'
import './Testimonials.css'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  const testimonials = [
    {
      quote: "The team at Portfolio Studio have been amazing and critical to our UI/UX journey. They challenge our thoughts for the better and have allowed us to become South Africa's fastest-growing Buy Now Pay Later platform. I cannot recommend them enough.",
      author: "Craig Newborn",
      role: "Former CEO, PayJustNow"
    },
    {
      quote: "Working with Portfolio Studio has been a genuinely outstanding experience. Their team brings a rare combination of creativity, technical expertise, and collaborative spirit. They led the project with confidence, and I recommend them without hesitation.",
      author: "Donna Blackwell-Kopotic",
      role: "Sims Lifecycle Service (US)"
    },
    {
      quote: "The team have a grasp of branding and product design like I've never seen before. We searched the globe for a tech-focused design agency and found that the top talent was right here.",
      author: "Colleen Harrison",
      role: "Former Head of Marketing, Payfast"
    },
    {
      quote: "Working with the team is like working with a bomb squad. They know exactly which wires to cut to get exactly the results we were looking for. They are the only agency we have on speed dial.",
      author: "Jason Bagley",
      role: "Founder and CEO, Growth Experts (US)"
    }
  ]

  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="testimonials" ref={sectionRef}>
      <div className="container">
        <motion.header
          ref={headerRef}
          className="testimonials-header"
          style={{ y }}
        >
          <motion.p 
            className="section-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Témoignages
          </motion.p>
          
          <motion.h2 
            className="testimonials-headline"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Quelques mots de mes clients appréciés
          </motion.h2>
        </motion.header>

        <div className="testimonials-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="testimonial-item"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <blockquote className="testimonial-quote">
                "{testimonials[currentIndex].quote}"
              </blockquote>
              
              <motion.div 
                className="testimonial-author"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <span className="author-name">{testimonials[currentIndex].author}</span>
                <span className="author-role">{testimonials[currentIndex].role}</span>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Progress indicators */}
          <div className="testimonials-progress">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`progress-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => {
                  setIsAutoPlaying(false)
                  setCurrentIndex(index)
                }}
                aria-label={`Go to testimonial ${index + 1}`}
              >
                <motion.span 
                  className="progress-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: index === currentIndex ? 1 : 0 }}
                  transition={{ duration: isAutoPlaying && index === currentIndex ? 6 : 0.3 }}
                />
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="testimonials-nav">
            <motion.button 
              className="nav-btn" 
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12.5 15l-5-5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
            <motion.button 
              className="nav-btn" 
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15l5-5-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
