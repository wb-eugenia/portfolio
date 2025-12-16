import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import './Navigation.css'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const { language, setLanguage } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogoClick = (e) => {
    e.preventDefault()
    const element = document.querySelector('#home')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <motion.nav
      className={`nav ${isScrolled ? 'nav-scrolled' : ''}`}
      role="navigation"
      aria-label="Navigation principale"
      initial={prefersReducedMotion ? false : { y: -100 }}
      animate={prefersReducedMotion ? false : { y: 0 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="nav-container">
        <a
          href="#home"
          className="nav-logo"
          onClick={handleLogoClick}
          aria-label="Retour à l'accueil"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2L15 8L21 9L16.5 14L17.5 20L12 17L6.5 20L7.5 14L3 9L9 8L12 2Z" fill="currentColor"/>
          </svg>
        </a>

        <div className="nav-language-toggle">
          <label htmlFor="language-select" className="sr-only">Sélectionner la langue</label>
          <select
            id="language-select"
            className="language-select"
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value)
            }}
            aria-label="Sélectionner la langue"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation
