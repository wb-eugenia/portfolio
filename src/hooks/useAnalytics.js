import { useEffect } from 'react'

// Simple analytics hook
export const useAnalytics = () => {
  const trackEvent = (eventName, eventData = {}) => {
    // Google Analytics 4
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, eventData)
    }
    
    // Console log for development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', eventName, eventData)
    }
  }

  const trackPageView = (pagePath) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', 'G-XXXXXXXXXX', {
        page_path: pagePath
      })
    }
  }

  const trackProjectClick = (projectTitle) => {
    trackEvent('project_view', {
      project_title: projectTitle,
      event_category: 'engagement',
      event_label: 'Project Click'
    })
  }

  const trackContactClick = (method) => {
    trackEvent('contact_click', {
      contact_method: method,
      event_category: 'engagement',
      event_label: 'Contact'
    })
  }

  return {
    trackEvent,
    trackPageView,
    trackProjectClick,
    trackContactClick
  }
}



