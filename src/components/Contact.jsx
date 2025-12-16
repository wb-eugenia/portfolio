import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { translations } from '../translations'
import { useAnalytics } from '../hooks/useAnalytics'
import './Contact.css'

const Contact = ({ onNewsletterClick }) => {
  const { language } = useLanguage()
  const t = translations[language].contact
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { trackContactClick, trackEvent } = useAnalytics()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    try {
      // Track form submission
      trackEvent('form_submit', {
        form_name: 'contact',
        event_category: 'engagement'
      })
      
      // Simulate API call (replace with actual endpoint)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      console.log('Form submitted:', formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', company: '', message: '' })
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000)
    } catch (error) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus(null), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  const handleContactClick = (method, value) => {
    trackContactClick(method)
    if (method === 'email') {
      window.location.href = `mailto:${value}`
    } else if (method === 'phone') {
      window.location.href = `tel:${value}`
    }
  }

  return (
    <section id="contact" className="contact section-dark" ref={ref}>
      <div className="container">
        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="section-eyebrow">{t.eyebrow}</p>
            <h2 className="contact-headline">
              {t.headline.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < t.headline.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </h2>
            <p className="contact-copy">
              {t.description}
            </p>
            
            <div className="contact-links">
              <a 
                href="mailto:walid.bouzidane@gmail.com" 
                className="contact-link"
                onClick={() => handleContactClick('email', 'walid.bouzidane@gmail.com')}
                aria-label="Envoyer un email à walid.bouzidane@gmail.com"
              >
                <span className="link-label">{t.email}</span>
                <span className="link-value">walid.bouzidane@gmail.com</span>
              </a>
              <a 
                href="tel:+33763130545" 
                className="contact-link"
                onClick={() => handleContactClick('phone', '+33763130545')}
                aria-label="Appeler au 07 63 13 05 45"
              >
                <span className="link-label">{t.phone}</span>
                <span className="link-value">07 63 13 05 45</span>
              </a>
              <div className="contact-link" aria-label="Localisation">
                <span className="link-label">{t.location}</span>
                <span className="link-value">{t.locationValue}</span>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            aria-label="Formulaire de contact"
            noValidate
          >
            <div className="form-group">
              <label htmlFor="name">{t.name}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={t.namePlaceholder}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">{t.email}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={t.emailPlaceholder}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="company">{t.company}</label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder={t.companyPlaceholder}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">{t.message}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t.messagePlaceholder}
                rows="5"
                required
              />
            </div>
            {submitStatus === 'success' && (
              <div className="form-success" role="alert" aria-live="polite">
                ✓ Message envoyé avec succès !
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="form-error" role="alert" aria-live="assertive">
                ✗ Erreur lors de l'envoi. Veuillez réessayer.
              </div>
            )}
            <button 
              type="submit" 
              className="btn-primary btn-full"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? 'Envoi en cours...' : t.send}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
