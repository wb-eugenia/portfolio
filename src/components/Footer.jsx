import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import './Footer.css'

const Footer = () => {
  const { t } = useLanguage()
  const [currentTime, setCurrentTime] = useState('')
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: '-50px' })

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end']
  })

  const brandingY = useTransform(scrollYProgress, [0, 1], [100, 0])
  const brandingOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])

  // Update time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      setCurrentTime(`${hours}:${minutes}:${seconds}`)
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const footerLinks = {
    site: [
      { name: 'Accueil', href: '#home' },
      { name: 'Projets', href: '#work' },
      { name: 'Compétences', href: '#skills' },
      { name: 'Contact', href: '#contact' }
    ],
    social: [
      { name: 'LinkedIn', href: 'https://linkedin.com/in/walid-bouzidane', icon: 'linkedin' },
      { name: 'GitHub', href: 'https://github.com/walidbouzidane', icon: 'github' },
      { name: 'Email', href: 'mailto:walid.bouzidane@gmail.com', icon: 'email' }
    ]
  }

  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  return (
    <footer className="footer" ref={footerRef} role="contentinfo" aria-label="Pied de page">
      <div className="container-large">
        {/* Top section with links and contact */}
        <div className="footer-top">
          {/* Site Index */}
          <motion.div 
            className="footer-column"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0 }}
          >
            <h4 className="footer-title">Index du site</h4>
            <nav aria-label="Navigation du site">
              <ul className="footer-links" role="list">
                {footerLinks.site.map((link, i) => (
                  <motion.li 
                    key={link.name}
                    role="listitem"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
                  >
                    <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)} aria-label={`Aller à ${link.name}`}>
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Social */}
          <motion.div 
            className="footer-column"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="footer-title">Réseaux sociaux</h4>
            <nav aria-label="Réseaux sociaux">
              <ul className="footer-links" role="list">
                {footerLinks.social.map((link, i) => (
                  <motion.li 
                    key={link.name}
                    role="listitem"
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                  >
                    <a 
                      href={link.href} 
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={`Visiter mon ${link.name}`}
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Contact CTA */}
          <motion.div 
            className="footer-contact"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.a 
              href="#contact" 
              className="footer-cta-btn"
              onClick={(e) => handleLinkClick(e, '#contact')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t.footer.contactMe}
              <span className="cta-dot"></span>
            </motion.a>
            
            <div className="footer-time">
              <span className="time">{currentTime}</span>
              <span className="timezone">(GMT+2)</span>
            </div>

            <div className="footer-contact-info">
              <p>{t.footer.tellMe.split('\n').map((line, i) => <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>)}</p>
              <div className="contact-links">
                <a href="tel:+33763130545">07 63 13 05 45</a>
                <a href="mailto:walid.bouzidane@gmail.com">{t.footer.writeMe}</a>
                {/* Newsletter removed for now */}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Center icon */}
        <motion.div 
          className="footer-icon"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 5L25 15L35 17L27.5 24L29 34L20 29L11 34L12.5 24L5 17L15 15L20 5Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
          </svg>
        </motion.div>

        {/* Large branding text */}
        <motion.div 
          className="footer-branding"
          style={{ y: brandingY, opacity: brandingOpacity }}
        >
          <h1 className="branding-text">Walid Bouzidane</h1>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
