import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import './FAQs.css'

const FAQItem = ({ faq, isOpen, onClick, index }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className={`faq-item ${isOpen ? 'open' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <button className="faq-question" onClick={onClick}>
        <span>{faq.question}</span>
        <motion.span
          className="faq-icon"
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p>{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  const faqs = [
    {
      question: 'What types of projects do you take on?',
      answer: 'We specialize in digital product design, brand identity, and web development. From early-stage startups to established enterprises, we adapt our process to fit your unique needs and goals.'
    },
    {
      question: 'How does your pricing work?',
      answer: 'We offer both project-based and retainer pricing. After an initial discovery call, we\'ll provide a detailed proposal with transparent pricing. No surprises, ever.'
    },
    {
      question: 'What is your design process?',
      answer: 'Our process involves four key phases: Discovery (understanding your goals), Design (creating solutions), Development (building with precision), and Delivery (launching with confidence). We keep you involved at every step.'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Timeline varies by scope. Brand identities typically take 6-8 weeks, while full product designs run 8-12 weeks. We\'ll provide a detailed timeline during our proposal phase.'
    },
    {
      question: 'Do you work with international clients?',
      answer: 'Absolutely. We work with clients worldwide and have established processes for remote collaboration that ensure seamless communication across time zones.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="faqs section-light">
      <div className="container">
        <motion.header
          ref={headerRef}
          className="faqs-header"
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="section-eyebrow">FAQs</p>
          <h2 className="faqs-headline">
            Questions? Answers.
          </h2>
        </motion.header>

        <div className="faqs-list">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => toggleFAQ(index)}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQs
