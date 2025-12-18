import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import './Skills.css'

// Import logos
import shopifyLogo from '../../assets/logos/shopify-color-svgrepo-com.svg'
import amazonLogo from '../../assets/logos/amazon-color-svgrepo-com.svg'
import googleAnalyticsLogo from '../../assets/logos/google-analytics-svgrepo-com.svg'
import n8nLogo from '../../assets/logos/n8n-color.svg'
import notionLogo from '../../assets/logos/notion-logo-svgrepo-com.svg'
import javascriptLogo from '../../assets/logos/javascript-svgrepo-com.svg'
import reactLogo from '../../assets/logos/react-svgrepo-com.svg'
import pythonLogo from '../../assets/logos/python-svgrepo-com.svg'
import sqlLogo from '../../assets/logos/sql-svgrepo-com.svg'
import cryptoLogo from '../../assets/logos/crypto-prices-svgrepo-com.svg'
import semrushLogo from '../../assets/logos/semrush.svg'
import figmaLogo from '../../assets/logos/figma-svgrepo-com.svg'
import googleAdsLogo from '../../assets/logos/google-ads-svgrepo-com.svg'
import lookerLogo from '../../assets/logos/looker-icon-svgrepo-com.svg'
import seoLogo from '../../assets/logos/seo-svgrepo-com.svg'
import cloudflareLogo from '../../assets/logos/cloudflare-svgrepo-com.svg'
import googleSheetsLogo from '../../assets/logos/sheets-sheet-svgrepo-com.svg'

const Skills = ({ isPaused = false }) => {
  const { t } = useLanguage()
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  // Technologies organisées par priorité et catégories
  const technologies = [
    // E-commerce & Platforms
    {
      name: 'Shopify',
      logoPath: shopifyLogo
    },
    {
      name: 'Amazon',
      logoPath: amazonLogo
    },
    // Development
    {
      name: 'React',
      logoPath: reactLogo
    },
    {
      name: 'JavaScript',
      logoPath: javascriptLogo
    },
    {
      name: 'Python',
      logoPath: pythonLogo
    },
    {
      name: 'Vite',
      logoPath: reactLogo // Fallback, à remplacer par logo Vite
    },
    {
      name: 'Tailwind',
      logoPath: reactLogo // Fallback, à remplacer par logo Tailwind
    },
    {
      name: 'SQL',
      logoPath: sqlLogo
    },
    // Automation & Tools
    {
      name: 'n8n',
      logoPath: n8nLogo
    },
    {
      name: 'Google Sheets',
      logoPath: googleSheetsLogo
    },
    {
      name: 'Cloudflare',
      logoPath: cloudflareLogo
    },
    // Analytics & Marketing
    {
      name: 'Google Analytics',
      logoPath: googleAnalyticsLogo
    },
    {
      name: 'Looker',
      logoPath: lookerLogo
    },
    {
      name: 'Google Ads',
      logoPath: googleAdsLogo
    },
    {
      name: 'Semrush',
      logoPath: semrushLogo
    },
    {
      name: 'SEO',
      logoPath: seoLogo
    },
    // Design
    {
      name: 'Figma',
      logoPath: figmaLogo
    },
    // Blockchain
    {
      name: 'Solana',
      logoPath: cryptoLogo // Fallback, à remplacer par logo Solana
    }
  ]

  // Duplicate array multiple times for seamless infinite scroll
  // We need at least 3 copies to ensure smooth looping
  const duplicatedTechs = [...technologies, ...technologies, ...technologies, ...technologies]

  // Calculate the width of one set of technologies for seamless looping
  const sliderRef = useRef(null)
  const [sliderWidth, setSliderWidth] = useState(0)
  
  // Estimate default width based on number of technologies
  // Each item is ~120px + 60px gap = ~180px per item, plus padding
  const estimatedWidth = technologies.length * 180 + 80

  useEffect(() => {
    if (!isInView) return // Don't calculate if section is not visible
    
    const calculateWidth = () => {
      if (sliderRef.current) {
        // Measure the actual width of one complete set
        // Since we have 4 identical copies, we can measure the first set
        const children = sliderRef.current.children
        if (children.length >= technologies.length) {
          let oneSetWidth = 0
          // Sum up the width of the first set of items
          for (let i = 0; i < technologies.length; i++) {
            const child = children[i]
            if (child) {
              const rect = child.getBoundingClientRect()
              oneSetWidth += rect.width
              // Add gap (60px on desktop, 40px on mobile) except for the last item
              if (i < technologies.length - 1) {
                const gap = window.innerWidth <= 734 ? 40 : 60
                oneSetWidth += gap
              }
            }
          }
          // Add padding (40px on each side on desktop, 20px on mobile)
          const padding = window.innerWidth <= 734 ? 40 : 80
          oneSetWidth += padding
          
          // Only update if we got a valid width
          if (oneSetWidth > 0) {
            setSliderWidth(oneSetWidth)
          }
        } else {
          // Fallback: wait a bit and recalculate
          setTimeout(calculateWidth, 100)
        }
      }
    }

    // Wait for images to load before calculating
    const checkAndCalculate = () => {
      const images = sliderRef.current?.querySelectorAll('img')
      if (images && images.length > 0) {
        let loadedCount = 0
        const totalImages = images.length
        let hasCalculated = false
        
        const checkAllLoaded = () => {
          loadedCount++
          if (loadedCount === totalImages && !hasCalculated) {
            hasCalculated = true
            // All images loaded, now calculate width
            setTimeout(calculateWidth, 150)
          }
        }
        
        images.forEach((img) => {
          if (img.complete) {
            checkAllLoaded()
          } else {
            img.addEventListener('load', checkAllLoaded, { once: true })
            img.addEventListener('error', checkAllLoaded, { once: true })
          }
        })
        
        // Fallback: calculate after max 2 seconds even if images haven't loaded
        setTimeout(() => {
          if (!hasCalculated) {
            hasCalculated = true
            calculateWidth()
          }
        }, 2000)
      } else {
        // No images or not ready yet, calculate after a delay
        setTimeout(calculateWidth, 300)
      }
    }
    
    // Initial calculation after a short delay
    const timeout = setTimeout(checkAndCalculate, 200)
    
    // Recalculate on window resize
    window.addEventListener('resize', calculateWidth)
    
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('resize', calculateWidth)
    }
  }, [technologies.length, isInView])

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="container-large">
        <motion.div
          className="skills-content"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="section-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t.skills.eyebrow}
          </motion.p>

          <motion.h2
            className="skills-headline"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {t.skills.headline}
          </motion.h2>
        </motion.div>

        <div className="skills-slider-container">
          <motion.div
            ref={sliderRef}
            className="skills-slider"
            animate={
              isPaused
                ? {}
                : {
                    x: [0, -(sliderWidth || estimatedWidth)]
                  }
            }
            transition={
              isPaused
                ? {}
                : {
                    x: {
                      repeat: Infinity,
                      repeatType: 'loop',
                      duration: 15,
                      ease: 'linear'
                    }
                  }
            }
          >
            {duplicatedTechs.map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                className="skill-item"
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="skill-logo">
                  <img 
                    src={tech.logoPath} 
                    alt={tech.name}
                    onError={(e) => {
                      // Fallback to text if image fails
                      e.target.style.display = 'none'
                      const fallback = e.target.nextSibling
                      if (fallback) fallback.style.display = 'block'
                    }}
                  />
                  <span className="skill-fallback" style={{ display: 'none' }}>
                    {tech.name}
                  </span>
                </div>
                <span className="skill-name">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills
