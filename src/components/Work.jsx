import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import { useAnalytics } from '../hooks/useAnalytics'
import { useLanguage } from '../contexts/LanguageContext'
import './Work.css'

// Project Card Component
const ProjectCard = ({ project, index, onClick }) => {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <motion.article
      ref={ref}
      className="project-card"
      role="article"
      aria-label={`Projet: ${project.title}`}
      tabIndex={0}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 60 }}
      animate={prefersReducedMotion ? false : (isInView ? { opacity: 1, y: 0 } : {})}
      transition={prefersReducedMotion ? { duration: 0 } : { 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      onClick={() => onClick(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick(project)
        }
      }}
    >
      {project.currentlyWorkingOn && (
        <div className="project-working-badge" aria-label={t.work.currentlyWorkingOn}>{t.work.currentlyWorkingOn}</div>
      )}
      {project.featured && !project.currentlyWorkingOn && (
        <div className="project-featured-badge" aria-label={t.work.featured}>{t.work.featured}</div>
      )}
      
      <div className="project-card-content">
        <div className="project-icon" aria-hidden="true">
          {project.icon}
        </div>
        
        <h3 className="project-card-title">{project.title}</h3>
        
        <p className="project-card-description">{project.description}</p>
        
        <div className="project-tags" role="list" aria-label="Technologies utilisées">
          {project.tags.map((tag, i) => (
            <span key={i} className="project-tag" role="listitem">{tag}</span>
          ))}
        </div>
        
        <div className="project-actions">
          <motion.button 
            className="project-view-btn"
            aria-label={`Voir les détails du projet ${project.title}`}
            whileHover={prefersReducedMotion ? false : { x: 4 }}
            onClick={(e) => {
              e.stopPropagation()
              onClick(project)
            }}
          >
            {t.work.viewDetails}
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
          
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-github-link"
              onClick={(e) => e.stopPropagation()}
              whileHover={{ x: 4 }}
            >
              GitHub
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0016 8c0-4.42-3.58-8-8-8z" fill="currentColor"/>
              </svg>
            </motion.a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

// Expanded Project Modal
const ProjectExpanded = ({ project, onClose }) => {
  const { t } = useLanguage()
  return (
    <motion.div 
      className="project-expanded-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
    >
      <motion.div 
        className="project-expanded"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="project-expanded-header">
          <div className="project-expanded-info">
            {project.featured && (
              <motion.span 
                className="project-featured-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {t.work.featured}
              </motion.span>
            )}
            <motion.h2 
              className="project-expanded-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {project.title}
            </motion.h2>
            <motion.p 
              className="project-expanded-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {project.fullDescription}
            </motion.p>
            <motion.div 
              className="project-expanded-tags"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {project.tags.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </motion.div>
          </div>
          
          <div className="project-expanded-nav">
            <span className="project-brand">Walid Bouzidane</span>
            <motion.button 
              className="close-btn"
              onClick={onClose}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </motion.button>
          </div>
        </div>

        {project.technicalDetails && project.technicalDetails.length > 0 && (
          <div className="project-expanded-content">
            <div className="project-expanded-details">
              <motion.div 
                className="project-details-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <h3 className="details-section-title">Technical Details:</h3>
                <ul className="details-list">
                  {project.technicalDetails.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </motion.div>

              {project.challenges && (
                <motion.div 
                  className="project-details-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <h3 className="details-section-title">Challenges Overcome:</h3>
                  <p className="challenges-text">{project.challenges}</p>
                </motion.div>
              )}
            </div>

          </div>
        )}

        <motion.div 
          className="project-expanded-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          {project.demoUrl && (
            <motion.a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn project-demo-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M11 3h6v6M17 3l-7 7M17 13v4a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              View Demo
            </motion.a>
          )}
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-action-btn project-source-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 5.5L3 10l4.5 4.5M12.5 5.5L17 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Source Code
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

const Work = ({ onProjectOpen, onProjectClose }) => {
  const { t, language } = useLanguage()
  const [selectedProject, setSelectedProject] = useState(null)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })
  const { trackProjectClick } = useAnalytics()
  
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  })

  const headerY = useTransform(scrollYProgress, [0, 0.3], [60, 0])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1])

  const allProjects = [
    {
      id: 9,
      title: 'ambre&musc',
      description: 'Optimisation E-commerce & Expansion Multi-Canaux',
      fullDescription: 'Transformation complète de la boutique Shopify ambre&musc avec optimisation SEO avancée et mise en place d\'un canal de vente Amazon. Résultats : augmentation de 200€ à 1500€/mois sur Shopify (+650%) grâce au SEO, et création d\'un nouveau canal Amazon générant 5000€/mois de revenus supplémentaires.',
      tags: ['Shopify', 'SEO', 'Amazon', 'E-commerce', 'Growth'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#d4af37" opacity="0.2"/>
          <path d="M24 12l3 9 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1 3-9z" fill="#d4af37"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #d4af37 0%, #b8941f 100%)',
      deviceType: 'tablet',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '200€ → 1500€ Shopify + 5000€ Amazon',
      technicalDetails: [
        'Optimisation SEO complète (recherche de mots-clés, meta tags, structure)',
        'Audit et amélioration de la performance Shopify',
        'Mise en place et optimisation du canal Amazon',
        'Stratégie de contenu et descriptions produits optimisées',
        'Analyse de données et suivi des performances multi-canaux'
      ],
      challenges: 'Transformer une boutique Shopify sous-performante (200€/mois) en une machine de vente multi-canaux générant 6500€/mois au total, tout en maintenant la cohérence de la marque et en optimisant chaque canal pour maximiser les conversions.',
      demoUrl: 'https://ambretmusc.com',
      githubUrl: null,
      featured: true,
      currentlyWorkingOn: true,
      date: '2024 - Aujourd\'hui'
    },
    {
      id: 10,
      title: 'GShock Master',
      description: 'Boutique E-commerce Shopify & Marketing TikTok',
      fullDescription: 'Lancement d\'une boutique Shopify spécialisée dans les montres G-Shock à l\'âge de 14 ans. Projet réalisé en 2 semaines, générant 250€ de chiffre d\'affaires uniquement grâce au trafic organique TikTok, sans budget publicitaire. Stratégie basée sur le contenu vidéo, le positionnement produit et l\'optimisation de la page de vente. Marge : achat 15€, vente 35€.',
      tags: ['Shopify', 'E-commerce', 'TikTok', 'Marketing', 'Dropshipping'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#0066cc" opacity="0.2"/>
          <circle cx="24" cy="24" r="10" stroke="#0066cc" strokeWidth="2"/>
          <path d="M24 14v10l7 4" stroke="#0066cc" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #0066cc 0%, #004499 100%)',
      deviceType: 'phone',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '',
      technicalDetails: [
        'Création et configuration de la boutique Shopify',
        'Gestion du stock et des produits G-Shock',
        'Stratégie de contenu vidéo TikTok organique',
        'Optimisation de la page de vente et conversion',
        'Positionnement produit et pricing (marge 133%)'
      ],
      challenges: 'Lancer une boutique e-commerce fonctionnelle à 14 ans avec une expérience limitée, générer du trafic organique sans budget publicitaire, et convertir les visiteurs TikTok en clients payants grâce à une stratégie de contenu et un positionnement produit efficace.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 11,
      title: 'Swatch x Omega Flipping',
      description: 'Business d\'Achat/Revente & Gestion de Logistique',
      fullDescription: 'Lancement d\'un business d\'achat/revente de montres Swatch x Omega en quantités limitées à l\'âge de 16 ans. Stratégie : faire la queue toute la nuit devant la boutique, parfois avec des amis rémunérés 70-100€ la nuit pour garder la place. Chaque montre était revendue sur eBay au double du prix, générant 200-300€ de marge par pièce, avec un ROI de 30% à 100% selon les modèles. Volume : 2 à 10 ventes par mois. Ce business a permis de développer des compétences en logistique, cash-flow et négociation, et a conduit à rencontrer l\'entrepreneur Albert Hadjez après une vente sur eBay.',
      tags: ['Reselling', 'eBay', 'Logistique', 'Cash-flow', 'Négociation'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#ff6b35" opacity="0.2"/>
          <circle cx="24" cy="24" r="12" stroke="#ff6b35" strokeWidth="2"/>
          <circle cx="24" cy="24" r="6" fill="#ff6b35"/>
          <path d="M24 12v6M24 30v6M12 24h6M30 24h6" stroke="#ff6b35" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
      deviceType: 'tablet',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '200-300€ marge/pièce | ROI 30-100%',
      technicalDetails: [
        'Organisation de queues nocturnes pour produits limités',
        'Gestion d\'équipe (rémunération 70-100€/nuit)',
        'Stratégie de revente sur eBay (double du prix)',
        'Gestion du cash-flow et de la logistique',
        'Négociation et relation client (rencontre avec Albert Hadjez)'
      ],
      challenges: 'Gérer un business de revente à 16 ans nécessitant une organisation logistique complexe (queues nocturnes, gestion d\'équipe), optimiser les marges (200-300€ par pièce) et le ROI (30-100%), tout en développant des compétences en négociation et en créant des opportunités de networking dans le secteur horloger.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 12,
      title: 'One Piece TCG Pop-up',
      description: 'Business de Revente & Coordination Remote',
      fullDescription: 'Exploitation d\'un pop-up store One Piece TCG à Châtelet avec limitation d\'achat à 12 boosters par personne. Stratégie : recrutement de plusieurs amis payés 15-20€ pour venir dès 7h30-8h, acheter chacun leur quota de boosters à 5€, puis revente sur des plateformes spécialisées entre 13 et 15€ l\'unité. Gestion de l\'opération à distance depuis le Maroc, coordination de l\'équipe et de la logistique depuis le téléphone. Résultat : plus de 2000€ de profit en environ une semaine et demie, démontrant la capacité à exploiter une hype, orchestrer une micro-équipe et gérer un business full remote.',
      tags: ['Reselling', 'TCG', 'Remote Management', 'Logistique', 'Coordination'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#ff6b6b" opacity="0.2"/>
          <rect x="14" y="14" width="20" height="20" rx="4" stroke="#ff6b6b" strokeWidth="2"/>
          <path d="M18 20h12M18 24h12M18 28h8" stroke="#ff6b6b" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
      deviceType: 'phone',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '',
      technicalDetails: [
        'Coordination d\'équipe à distance (rémunération 15-20€)',
        'Organisation logistique depuis le Maroc (full remote)',
        'Stratégie d\'achat groupé (12 boosters/personne à 5€)',
        'Revente sur plateformes spécialisées (13-15€/unité)',
        'Gestion de la hype et timing d\'exploitation'
      ],
      challenges: 'Gérer un business de revente à distance depuis le Maroc, coordonner une micro-équipe sur place à Châtelet, exploiter une fenêtre d\'opportunité limitée (pop-up store) avec des contraintes d\'achat, et générer plus de 2000€ de profit en une semaine et demie en gérant toute la logistique depuis un téléphone.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 13,
      title: 'Solana / NFT Snek',
      description: 'Expérience Crypto/NFT & Gestion du Risque',
      fullDescription: 'Expérience dans le trading NFT sur Solana pendant le bull-run de fin 2021 à l\'âge de 14 ans. Mint d\'un NFT gratuit du projet "The Sneks" en profitant d\'un glitch permettant d\'obtenir deux NFTs en ne payant que les frais de gas. Revente d\'un Snek pour environ 200$. Plus tard, tentative d\'échange du dernier Snek contre un Degenerate Ape Academy (floor > 60 SOL) sur Discord, mais réception d\'un faux NFT détecté au moment du listing sur Solanart ("Fungible Token Unknown"). Cette expérience a enseigné très tôt la valeur de la vérification on-chain, la méfiance vis-à-vis des deals trop beaux pour être vrais, et la gestion du risque dans les marchés crypto/NFT.',
      tags: ['NFT', 'Solana', 'Crypto', 'Trading', 'Risk Management'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#14f195" opacity="0.2"/>
          <path d="M24 12c-4 0-8 3-8 8s4 8 8 8 8-3 8-8-4-8-8-8z" stroke="#14f195" strokeWidth="2"/>
          <path d="M16 28c0 4 3 8 8 8s8-4 8-8" stroke="#14f195" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="20" cy="18" r="1.5" fill="#14f195"/>
          <circle cx="28" cy="18" r="1.5" fill="#14f195"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #14f195 0%, #00d4aa 100%)',
      deviceType: 'phone',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '',
      technicalDetails: [
        'Exploitation d\'un glitch technique (mint double)',
        'Trading NFT sur Solana pendant bull-run 2021',
        'Revente sur marketplace (200$ de profit)',
        'Détection d\'arnaque (faux NFT Degenerate Ape)',
        'Apprentissage de la vérification on-chain'
      ],
      challenges: 'Naviguer dans l\'écosystème NFT Solana à 14 ans, identifier et exploiter des opportunités (glitch de mint), tout en apprenant à détecter les arnaques et à gérer les risques dans un marché volatile et peu régulé, notamment en vérifiant l\'authenticité on-chain des NFTs avant toute transaction.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 14,
      title: 'Vinted Streetwear',
      description: 'Business de Revente & Apprentissage Scalabilité',
      fullDescription: 'Lancement d\'une activité de revente de vêtements de sport et streetwear (Nike, Adidas, Converse…) sur Vinted à l\'âge de 13 ans. Process : sourcing local, nettoyage et préparation des pièces, photos propres, descriptions optimisées. Volume : 10 à 40 ventes par mois. Profit moyen : 5-15€ par article avec un ROI entre 100% et 600%. Profit total : environ 500€. Avec le recul, compréhension que le modèle était peu rentable en temps (heures passées à chiner, laver, repasser, emballer et aller au point relais), ce qui a enseigné la notion de coût caché du temps et l\'importance de penser scalabilité avant de lancer un business.',
      tags: ['Reselling', 'Vinted', 'Streetwear', 'E-commerce', 'Learning'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#ff6b9d" opacity="0.2"/>
          <path d="M18 16h12M18 20h12M18 24h8" stroke="#ff6b9d" strokeWidth="2" strokeLinecap="round"/>
          <rect x="14" y="28" width="20" height="8" rx="2" stroke="#ff6b9d" strokeWidth="2"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
      deviceType: 'phone',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Sourcing local de vêtements streetwear (Nike, Adidas, Converse)',
        'Préparation des produits (lavage, repassage, emballage)',
        'Photographie produit et optimisation des descriptions',
        'Gestion des ventes sur Vinted (10-40 ventes/mois)',
        'Analyse de rentabilité et apprentissage de la scalabilité'
      ],
      challenges: 'Gérer un business de revente à 13 ans en comprenant que la rentabilité apparente (ROI 100-600%) masquait un coût caché du temps considérable (sourcing, préparation, logistique), et apprendre l\'importance de penser scalabilité et efficacité opérationnelle avant de lancer un business, même si les marges semblent attractives.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 15,
      title: 'YouTube Piano Channel',
      description: 'Création de Contenu & Marketing de Contenu',
      fullDescription: 'Lancement d\'une chaîne YouTube de tutoriels piano en partant simplement de l\'envie d\'apprendre un nouvel instrument. Achat d\'un piano et création de plus de 50 vidéos sur plusieurs années, enseignant comment jouer des morceaux préférés. La chaîne a cumulé plus de 330 000 vues avec une vidéo de tutoriel qui a frôlé les 100 000 vues à elle seule. Pas de réelle monétisation financière mais forte traction organique. Cette expérience a enseigné les fondamentaux du marketing de contenu : comprendre une audience, optimiser les miniatures et titres, travailler le watch time, et engager une communauté sur le long terme.',
      tags: ['YouTube', 'Content Marketing', 'Création Vidéo', 'Community Building', 'SEO'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#ff0000" opacity="0.2"/>
          <rect x="18" y="14" width="12" height="20" rx="2" stroke="#ff0000" strokeWidth="2"/>
          <path d="M16 20h16M16 24h16M16 28h12" stroke="#ff0000" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)',
      deviceType: 'tablet',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '330K+ vues | 50+ vidéos',
      technicalDetails: [
        'Création de plus de 50 tutoriels piano sur plusieurs années',
        'Optimisation SEO (titres, descriptions, tags)',
        'Design de miniatures optimisées pour le CTR',
        'Travail sur le watch time et l\'engagement',
        'Construction d\'une communauté organique'
      ],
      challenges: 'Transformer une passion personnelle (apprendre le piano) en contenu éducatif engageant, comprendre les mécanismes de l\'algorithme YouTube, optimiser chaque élément (miniatures, titres, watch time) pour maximiser la traction organique, et maintenir la régularité de publication sur plusieurs années pour construire une audience fidèle.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 16,
      title: 'Cowies NFT Collection',
      description: 'Création NFT & Gestion de Communauté Web3',
      fullDescription: 'Lancement d\'une collection NFT "Cowies" sur Solana après avoir flip des NFT. Process : création manuelle de chaque élément en pixel art (yeux, chapeaux, ailes, vêtements), puis utilisation d\'un script Python pour combiner automatiquement les éléments et générer les NFT avec un identifiant on-chain unique. Même si le projet n\'a pas généré de revenus, expérience de gestion d\'une communauté sur X et Discord, attirant environ 2 000 membres autour du projet. Cette expérience a formé à la génération programmatique d\'assets, aux bases techniques du mint sur Solana et aux limites de la "fake traction" (serveurs remplis de prestataires plutôt que de vrais acheteurs), ce qui aide aujourd\'hui à mieux qualifier une audience et à prioriser son temps.',
      tags: ['NFT', 'Solana', 'Python', 'Pixel Art', 'Community Management'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#14f195" opacity="0.2"/>
          <rect x="16" y="16" width="16" height="16" rx="2" fill="#14f195" opacity="0.3"/>
          <circle cx="20" cy="20" r="1.5" fill="#14f195"/>
          <circle cx="28" cy="20" r="1.5" fill="#14f195"/>
          <path d="M22 24c0 2 1 4 2 4s2-2 2-4" stroke="#14f195" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #14f195 0%, #00d4aa 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '',
      technicalDetails: [
        'Création manuelle d\'éléments pixel art (yeux, chapeaux, ailes, vêtements)',
        'Développement d\'un script Python pour génération automatique',
        'Combinaison programmatique d\'éléments avec identifiants on-chain uniques',
        'Mint de collection NFT sur Solana',
        'Gestion de communauté sur X et Discord (2000 membres)'
      ],
      challenges: 'Créer une collection NFT complète en combinant création artistique manuelle (pixel art) et génération programmatique, gérer une communauté Web3 de 2000 membres, et apprendre à distinguer la vraie traction de la "fake traction" (prestataires vs vrais acheteurs), ce qui a enseigné l\'importance de qualifier une audience et de prioriser son temps sur des projets avec un réel potentiel.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 17,
      title: 'Amazon FBA Arbitrage',
      description: 'Business E-commerce & Automatisation Logistique',
      fullDescription: 'Gestion d\'un business Amazon FBA en arbitrage retail/online, sourçant des produits en Europe et les stockant dans les entrepôts Amazon qui assurent la logistique et le service client. Sur la dernière année, l\'activité a généré environ 100 000€ de chiffre d\'affaires. Une partie du volume est désormais préparée automatiquement par un agent en Chine qui s\'occupe du packaging et de l\'expédition vers Amazon. Cette automatisation permet de se concentrer sur le sourcing, l\'analyse des marges et l\'optimisation des listings, plutôt que sur l\'opérationnel manuel (préparation de colis, étiquetage, dépôts en point relais).',
      tags: ['Amazon FBA', 'E-commerce', 'Arbitrage', 'Automatisation', 'Logistique'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#ff9900" opacity="0.2"/>
          <path d="M24 16l-8 8 8 8 8-8-8-8z" fill="#ff9900"/>
          <path d="M16 28h16" stroke="#ff9900" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #ff9900 0%, #ff8800 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Sourcing de produits en arbitrage retail/online en Europe',
        'Gestion du stockage dans les entrepôts Amazon FBA',
        'Automatisation de la préparation via agent en Chine',
        'Optimisation des listings et analyse des marges',
        'Délégation de la logistique et du service client à Amazon'
      ],
      challenges: 'Scaler un business Amazon FBA en arbitrage tout en automatisant les processus opérationnels manuels (packaging, étiquetage, expédition) via un agent en Chine, permettant de se concentrer sur les activités à forte valeur ajoutée (sourcing, analyse de marges, optimisation) et générer 100 000€ de CA annuel.',
      demoUrl: null,
      githubUrl: null,
      featured: true,
      currentlyWorkingOn: true,
      date: '2023 - Aujourd\'hui'
    },
    {
      id: 18,
      title: 'Immo-AI',
      description: 'SaaS Agent Immobilier IA & Orchestration n8n',
      fullDescription: 'Immo-AI est un SaaS en cours de développement qui sert d\'agent immobilier IA : un chatbot spécialisé capable de répondre à des questions sur les biens, le marché et les process, en s\'appuyant sur des données immobilières structurées et non structurées. L\'orchestration repose sur n8n : plusieurs workflows gèrent l\'ingestion des données (scraping / API / documents), la mise en base vectorielle et la chaîne RAG (retrieval + génération), ce qui permet d\'ajouter ou modifier des sources sans écrire de backend lourd. L\'objectif produit est de proposer aux agences et investisseurs un "assistant expert" plug-and-play (widget ou interface web) qui automatise une partie des réponses aux prospects et des analyses de biens, tout en restant facilement itérable côté logique grâce à n8n.',
      tags: ['SaaS', 'IA', 'n8n', 'RAG', 'Real Estate'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#6366f1" opacity="0.2"/>
          <rect x="14" y="14" width="20" height="20" rx="4" stroke="#6366f1" strokeWidth="2"/>
          <path d="M18 20h12M18 24h12M18 28h8" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '',
      technicalDetails: [
        'Développement d\'un chatbot IA spécialisé immobilier',
        'Orchestration avec n8n (workflows d\'ingestion de données)',
        'Intégration de données structurées et non structurées',
        'Mise en base vectorielle et chaîne RAG (retrieval + génération)',
        'Widget plug-and-play pour agences et investisseurs'
      ],
      challenges: 'Créer un SaaS d\'agent immobilier IA qui combine ingestion de données multiples (scraping, API, documents), traitement avec RAG, et orchestration flexible via n8n pour permettre des itérations rapides sans backend lourd, tout en proposant une solution plug-and-play pour automatiser les réponses aux prospects et les analyses de biens.',
      demoUrl: 'https://main.immo-ai.pages.dev',
      githubUrl: null,
      featured: true,
      currentlyWorkingOn: true,
      date: '2024 - Aujourd\'hui'
    },
    {
      id: 19,
      title: 'Calendar-Landing',
      description: 'SaaS Prise de Rendez-vous & Alternative Scheduling',
      fullDescription: 'Calendar-Landing est une application de prise de rendez-vous pensée comme une alternative légère à Squarespace Scheduling et Planity, en ciblant leurs limites : peu de personnalisation, intégrations restreintes, coûts qui montent vite et logique de planning parfois rigide pour les salons et indépendants. L\'app propose une page de réservation moderne et très simple à déployer (hébergement statique type Cloudflare Pages), avec un agenda en ligne, des créneaux configurables, des rappels automatiques et des options orientées métiers (pauses ménage, clients VIP sans acompte, options de services, etc.) qui manquent souvent sur les solutions existantes. L\'objectif est d\'offrir un outil de scheduling plus flexible, plus personnalisable visuellement que Squarespace, et plus transparent sur les flux de paiement et la relation client que Planity, tout en restant ultra simple pour un indépendant ou un petit salon.',
      tags: ['SaaS', 'Scheduling', 'Appointment Booking', 'Cloudflare', 'Product Design'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#3b82f6" opacity="0.2"/>
          <rect x="14" y="14" width="20" height="20" rx="4" stroke="#3b82f6" strokeWidth="2"/>
          <path d="M18 20h12M18 24h12M18 28h8" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="24" cy="18" r="1.5" fill="#3b82f6"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Développement d\'une page de réservation moderne et déployable facilement',
        'Hébergement statique sur Cloudflare Pages',
        'Agenda en ligne avec créneaux configurables',
        'Système de rappels automatiques',
        'Options métiers avancées (pauses ménage, clients VIP, services)'
      ],
      challenges: 'Créer une alternative aux solutions de scheduling existantes (Squarespace, Planity) en offrant plus de flexibilité, de personnalisation visuelle et de transparence sur les flux de paiement, tout en restant ultra simple à déployer et utiliser pour des indépendants ou petits salons, avec des fonctionnalités orientées métiers qui manquent sur les solutions actuelles.',
      demoUrl: 'https://calendar-landing.pages.dev',
      githubUrl: null,
      featured: true,
      date: '2024 - Aujourd\'hui'
    },
    {
      id: 20,
      title: 'Monki',
      description: 'SaaS Gamification de l\'Apprentissage Scolaire',
      fullDescription: 'Monki est un SaaS de gamification de l\'apprentissage scolaire : les élèves gagnent des "bananes" en participant en classe, rendant leurs devoirs ou réussissant des activités, avec un système de points, niveaux et classements qui rend le travail scolaire plus ludique. Ces bananes sont ensuite convertibles en avantages réels (par exemple réductions ou accès prioritaire à des activités culturelles type pass Culture ou partenaires locaux), ce qui crée un pont direct entre efforts à l\'école et récompenses dans la "vraie vie". Monki vise à offrir aux établissements un outil clé en main pour suivre la progression des élèves, animer la classe comme un jeu et piloter un catalogue de récompenses alignées avec leurs objectifs pédagogiques et culturels.',
      tags: ['SaaS', 'EdTech', 'Gamification', 'Education', 'Product Design'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#fbbf24" opacity="0.2"/>
          <path d="M24 12c-4 0-8 3-8 8 0 2 1 4 3 5v8c0 2 2 4 5 4s5-2 5-4v-8c2-1 3-3 3-5 0-5-4-8-8-8z" stroke="#fbbf24" strokeWidth="2"/>
          <circle cx="20" cy="18" r="1.5" fill="#fbbf24"/>
          <circle cx="28" cy="18" r="1.5" fill="#fbbf24"/>
          <path d="M20 22c0 2 1 3 4 3s4-1 4-3" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      deviceType: 'tablet',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: 'Gamification scolaire avec récompenses réelles',
      technicalDetails: [
        'Système de gamification avec points, niveaux et classements',
        'Gestion des "bananes" gagnées par les élèves',
        'Conversion des bananes en avantages réels (pass Culture, partenaires)',
        'Suivi de progression des élèves pour les établissements',
        'Catalogue de récompenses personnalisable par objectifs pédagogiques'
      ],
      challenges: 'Créer un SaaS de gamification éducative qui transforme l\'apprentissage en jeu tout en créant un pont tangible entre efforts scolaires et récompenses réelles, offrant aux établissements un outil clé en main pour animer les classes, suivre les progressions et piloter un système de récompenses aligné avec leurs objectifs pédagogiques et culturels.',
      demoUrl: 'https://master.gamification-app.pages.dev',
      githubUrl: null,
      featured: true,
      date: '2024 - Aujourd\'hui'
    },
    {
      id: 21,
      title: 'Freelance Fortnite / Verse',
      description: 'Développement UEFN & Mécaniques de Jeu',
      fullDescription: 'Travail en freelance sur Unreal Engine for Fortnite (UEFN) pendant environ trois mois, développant des mécaniques de jeu et de l\'UI en Verse pour des clients, avec un TJM autour de 300€. Décision d\'arrêter cette activité car le développement en Verse est encore très manuel, répétitif et fatigant, d\'autant plus que les IA actuelles maîtrisent mal ce langage spécifique à Fortnite, ce qui limite fortement l\'automatisation du travail.',
      tags: ['UEFN', 'Verse', 'Game Development', 'Freelance', 'Unreal Engine'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#00d9ff" opacity="0.2"/>
          <path d="M24 14l-6 6 6 6 6-6-6-6z" fill="#00d9ff"/>
          <circle cx="24" cy="30" r="3" fill="#00d9ff"/>
        </svg>
      ),
      theme: 'dark',
      gradient: 'linear-gradient(135deg, #00d9ff 0%, #0099cc 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #1a1a1a 0%, #2d2d2d 100%)',
      mockupText: '',
      technicalDetails: [
        'Développement de mécaniques de jeu sur UEFN',
        'Création d\'interfaces utilisateur en Verse',
        'Programmation en Verse (langage spécifique Fortnite)',
        'Travail en freelance avec TJM ~300€',
        'Durée : 3 mois'
      ],
      challenges: 'Développer des mécaniques de jeu et de l\'UI en Verse pour Fortnite, un langage encore peu mature et très manuel, avec des limitations importantes en termes d\'automatisation (les IA maîtrisent mal ce langage spécifique), rendant le travail répétitif et fatigant malgré un TJM attractif de 300€.',
      demoUrl: null,
      githubUrl: null,
      featured: false
    },
    {
      id: 22,
      title: 'Eugenia School',
      description: 'Système de Gamification & Web-App No-Code',
      fullDescription: 'Conception d\'un système complet de gamification des challenges étudiants pour Eugenia School, basé sur une web-app SPA (React + Vite + Tailwind) connectée à une "BDD" Google Sheets faisant office de backend no-code. La base de données gérait profils élèves, missions, points et classements, avec automatisation de plusieurs workflows : validation des participations via une interface interne, attribution automatique de points, envoi d\'e-mails et gestion de plusieurs feuilles (scores, missions, utilisateurs) pour suivre la progression en temps réel.',
      tags: ['React', 'Vite', 'Tailwind', 'Google Sheets', 'Gamification'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#8b5cf6" opacity="0.2"/>
          <path d="M24 12l-8 8 8 8 8-8-8-8z" fill="#8b5cf6"/>
          <path d="M16 28h16" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="20" cy="32" r="1.5" fill="#8b5cf6"/>
          <circle cx="24" cy="32" r="1.5" fill="#8b5cf6"/>
          <circle cx="28" cy="32" r="1.5" fill="#8b5cf6"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Développement d\'une web-app SPA avec React + Vite + Tailwind',
        'Backend no-code avec Google Sheets (BDD)',
        'Gestion de profils élèves, missions, points et classements',
        'Automatisation de workflows (validation, attribution de points, e-mails)',
        'Interface interne pour suivi de progression en temps réel'
      ],
      challenges: 'Créer un système complet de gamification avec une architecture hybride combinant une web-app moderne (React + Vite + Tailwind) et un backend no-code basé sur Google Sheets, tout en automatisant les workflows de validation, attribution de points et communication, et en gérant plusieurs feuilles de calcul pour un suivi en temps réel de la progression des étudiants.',
      demoUrl: 'https://eugenia-challenge.pages.dev',
      githubUrl: null,
      featured: false
    },
    {
      id: 23,
      title: 'Analyse de Rentabilité - Fournitures de Bureau',
      description: 'Analyse de la Rentabilité & Efficacité des Remises',
      fullDescription: 'Analyse approfondie de la rentabilité pour une société de fournitures de bureau / e-commerce préoccupée par l\'érosion de sa marge et les coûts logistiques. L\'objectif principal était de répondre à la question : "Les remises que nous accordons sont-elles profitables ou destructrices de valeur ?". Réalisation d\'un dashboard Looker Studio permettant d\'analyser l\'efficacité de la politique de remises, l\'impact sur les marges, et l\'optimisation des coûts logistiques pour identifier les opportunités d\'amélioration de la rentabilité globale.',
      tags: ['Looker Studio', 'Analytics', 'E-commerce', 'Business Intelligence', 'Data Analysis'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#4285f4" opacity="0.2"/>
          <rect x="14" y="14" width="20" height="20" rx="2" stroke="#4285f4" strokeWidth="2"/>
          <path d="M18 20h12M18 24h8M18 28h12" stroke="#4285f4" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="24" cy="18" r="1.5" fill="#4285f4"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #4285f4 0%, #1a73e8 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Création d\'un dashboard Looker Studio pour analyse de rentabilité',
        'Analyse de l\'efficacité de la politique de remises',
        'Évaluation de l\'impact des remises sur les marges',
        'Analyse des coûts logistiques et leur impact sur la rentabilité',
        'Identification des opportunités d\'optimisation'
      ],
      challenges: 'Analyser la rentabilité d\'une entreprise de fournitures de bureau en identifiant si les remises accordées sont profitables ou destructrices de valeur, tout en tenant compte de l\'érosion des marges et des coûts logistiques, pour fournir des insights actionnables permettant d\'optimiser la politique de remises et améliorer la rentabilité globale.',
      demoUrl: 'https://lookerstudio.google.com/reporting/abf4dace-1fab-4bde-8318-5dd04fffb287',
      githubUrl: null,
      featured: false
    },
    {
      id: 24,
      title: 'Analyse de Comportement - GA4 Merch Shop',
      description: 'Analyse Mobile vs Desktop & Performance Utilisateurs',
      fullDescription: 'Analyse approfondie du comportement et des performances des utilisateurs selon le type d\'appareil pour un GA4 Merch Shop. Projet réalisé en groupe (Corentin, Bruno, Walid) avec pour objectif de comparer le comportement et les performances des utilisateurs selon le type d\'appareil pour des recommandations UX ou marketing. Dashboard Looker Studio incluant : taux de conversion par appareil (Mobile, Desktop, Tablet), répartition du revenu par catégorie d\'appareil, comparaison de l\'engagement (temps d\'engagement moyen et nombre de pages vues par session), et évolution de la part de trafic entre Mobile et Desktop sur la période analysée.',
      tags: ['Looker Studio', 'Google Analytics 4', 'UX Analysis', 'Data Analysis', 'Mobile vs Desktop'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#34a853" opacity="0.2"/>
          <rect x="12" y="12" width="24" height="24" rx="4" stroke="#34a853" strokeWidth="2"/>
          <path d="M18 20h12M18 24h10M18 28h12" stroke="#34a853" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="20" cy="18" r="1.5" fill="#34a853"/>
          <circle cx="28" cy="18" r="1.5" fill="#34a853"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #34a853 0%, #2d8f47 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Dashboard Looker Studio connecté à Google Analytics 4',
        'Analyse du taux de conversion par appareil (Mobile, Desktop, Tablet)',
        'Répartition du revenu par catégorie d\'appareil',
        'Comparaison de l\'engagement (temps moyen et pages vues par session)',
        'Analyse des tendances de trafic Mobile vs Desktop'
      ],
      challenges: 'Comparer efficacement le comportement et les performances des utilisateurs selon le type d\'appareil pour un GA4 Merch Shop, en analysant les taux de conversion, la répartition du revenu, l\'engagement et les tendances de trafic, afin de fournir des recommandations UX et marketing actionnables pour optimiser l\'expérience utilisateur selon le type d\'appareil.',
      demoUrl: 'https://lookerstudio.google.com/reporting/9af93a97-5763-4a00-a04e-1279285261e3',
      githubUrl: null,
      featured: false
    },
    {
      id: 25,
      title: 'Analyse de Gravité des Accidents de Véhicules',
      description: 'Analyse des Caractéristiques & Dynamique des Collisions',
      fullDescription: 'Analyse approfondie des facteurs déterminant la gravité des accidents de véhicules. Projet d\'analyse de données visant à répondre à la question : "Comment les caractéristiques des véhicules et la dynamique des collisions déterminent-elles la gravité des accidents ?". Utilisation de Google Sheets pour l\'analyse et la visualisation des données, incluant l\'analyse des corrélations entre les caractéristiques des véhicules (type, âge, taille), les conditions de collision (vitesse, angle, type de collision), et la gravité des accidents (blessures, décès, dommages matériels). Présentation des résultats et insights via Canva.',
      tags: ['Google Sheets', 'Data Analysis', 'Statistics', 'Data Visualization', 'Accident Analysis'],
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="8" fill="#ea4335" opacity="0.2"/>
          <rect x="12" y="12" width="24" height="24" rx="4" stroke="#ea4335" strokeWidth="2"/>
          <path d="M18 18h12M18 22h10M18 26h12" stroke="#ea4335" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="20" cy="16" r="1.5" fill="#ea4335"/>
          <circle cx="28" cy="16" r="1.5" fill="#ea4335"/>
          <path d="M16 30l8-4 8 4" stroke="#ea4335" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      theme: 'light',
      gradient: 'linear-gradient(135deg, #ea4335 0%, #c5221f 100%)',
      deviceType: 'laptop',
      screenBg: 'linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)',
      mockupText: '',
      technicalDetails: [
        'Analyse de données d\'accidents de véhicules avec Google Sheets',
        'Analyse des corrélations entre caractéristiques des véhicules et gravité',
        'Étude de la dynamique des collisions (vitesse, angle, type)',
        'Visualisation des données et création de graphiques',
        'Présentation des résultats et insights via Canva'
      ],
      challenges: 'Analyser les facteurs déterminants de la gravité des accidents de véhicules en identifiant les corrélations entre les caractéristiques des véhicules (type, âge, taille), la dynamique des collisions (vitesse, angle, type de collision), et la gravité des accidents (blessures, décès, dommages matériels), pour fournir des insights actionnables permettant de mieux comprendre les risques et potentiellement améliorer la sécurité routière.',
      demoUrl: 'https://www.canva.com/design/DAG4ZHdES7M/6MGgt9qtPJU68CVw8hvn4A/view?utm_content=DAG4ZHdES7M&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h1c2d73bfbf',
      githubUrl: null,
      featured: false
    }
  ]

  // Trier les projets pour que les "Currently Working On" soient toujours en haut
  const sortedProjects = [...allProjects].sort((a, b) => {
    if (a.currentlyWorkingOn && !b.currentlyWorkingOn) return -1
    if (!a.currentlyWorkingOn && b.currentlyWorkingOn) return 1
    return 0
  })
  
  const workingOnProjects = sortedProjects.filter(p => p.currentlyWorkingOn)
  const displayedProjects = showAllProjects ? sortedProjects : workingOnProjects
  const remainingCount = sortedProjects.length - workingOnProjects.length

  const handleCardClick = (project) => {
    setSelectedProject(project)
    document.body.style.overflow = 'hidden'
    if (onProjectOpen) onProjectOpen()
    trackProjectClick(project.title)
  }

  const handleCloseExpanded = () => {
    setSelectedProject(null)
    document.body.style.overflow = ''
    if (onProjectClose) onProjectClose()
  }

  return (
    <section id="work" className="work" ref={sectionRef}>
      <div className="container-large">
        <motion.header
          ref={headerRef}
          className="work-header"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <motion.div 
            className="work-header-content"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="work-title">
              {t.work.title}
              <span className="title-underline"></span>
            </h2>
            <p className="work-subtitle">
              {t.work.subtitle}
            </p>
          </motion.div>
        </motion.header>

        <div className="work-grid">
          {displayedProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              onClick={handleCardClick}
            />
          ))}
        </div>

        <motion.div
          className="work-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {!showAllProjects ? (
            <motion.button 
              className="view-all-btn"
              onClick={() => setShowAllProjects(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none"
                style={{ transform: 'rotate(0deg)', transition: 'transform 0.3s ease' }}
              >
                <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {t.work.viewAll} ({remainingCount} {language === 'fr' ? 'de plus' : 'more'})
            </motion.button>
          ) : (
            <motion.button 
              className="view-all-btn"
              onClick={() => setShowAllProjects(false)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none"
                style={{ transform: 'rotate(180deg)', transition: 'transform 0.3s ease' }}
              >
                <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {t.work.showLess}
            </motion.button>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectExpanded 
            project={selectedProject} 
            onClose={handleCloseExpanded}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Work
