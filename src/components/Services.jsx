import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import './Services.css'

const ServiceCard = ({ service, index, total }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center']
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1])
  const x = useTransform(scrollYProgress, [0, 0.5], [50, 0])

  return (
    <motion.div
      ref={ref}
      className="service-card"
      style={{ opacity, x }}
    >
      <motion.div 
        className="service-number"
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1 }}
      >
        {String(index + 1).padStart(2, '0')}
      </motion.div>
      
      <div className="service-content">
        <motion.h3 
          className="service-title"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.1 }}
        >
          {service.title}
        </motion.h3>
        
        <motion.p 
          className="service-description"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        >
          {service.description}
        </motion.p>
      </div>
      
      <motion.div 
        className="service-arrow"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
        whileHover={{ x: 5 }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </motion.div>
  )
}

const Services = () => {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })
  
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const headlineY = useTransform(scrollYProgress, [0, 0.5], [80, 0])

  const services = [
    {
      title: 'Stratégie et design de produits',
      description: 'Les grands produits ne se créent pas par hasard, ils sont façonnés par la perspicacité. Je creuse dans la recherche, les audits et les tests utilisateurs pour comprendre les besoins, puis je traduis ces découvertes en solutions UX intelligentes et intuitives où chaque décision a un objectif.'
    },
    {
      title: 'Design d\'applications et de sites web',
      description: 'Je pense différemment pour m\'assurer que votre produit se démarque et établit la norme. Je construis des interfaces belles et intuitives qui sont convaincantes et cohérentes, alimentées par des systèmes de design évolutifs.'
    },
    {
      title: 'Stratégie de marque et design d\'identité',
      description: 'Pourquoi ressembler à quelqu\'un d\'autre quand vous voulez vous démarquer ? Ensemble, nous créons des identités de marque uniques à travers tous les points de contact avec une approche numérique en premier. J\'apporte l\'étincelle en distillant l\'ADN de votre marque et en arrivant à la racine de ce que vos utilisateurs veulent vraiment.'
    }
  ]

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="container-large">
        <motion.header
          ref={headerRef}
          className="services-header"
          style={{ y: headlineY }}
        >
          <motion.p 
            className="section-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Ce que je fais
          </motion.p>
          
          <motion.h2 
            className="services-headline"
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Découvrez mes services et comment je façonne des expériences numériques et de marque axées sur un objectif.
          </motion.h2>
        </motion.header>

        <div className="services-list">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              service={service} 
              index={index}
              total={services.length}
            />
          ))}
        </div>

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.a 
            href="#contact" 
            className="btn-link"
            whileHover={{ x: 10 }}
          >
            Ce Que Je Fais
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
