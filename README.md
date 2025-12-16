# Portfolio Studio

Un portfolio moderne avec un design inspiré d'Apple — minimaliste, élégant, avec des animations de scroll sophistiquées.

## ✨ Caractéristiques

- **Design Apple-like** — Typographie SF Pro, espacement généreux, animations fluides
- **Scroll Animations** — Parallax, sticky sections, fade-in effects
- **Performance** — Build optimisé avec Vite, lazy loading
- **Responsive** — Mobile-first, adapté à tous les écrans
- **Dark Mode** — Palette de couleurs sombre élégante

## 🎨 Design System

### Typographie
- SF Pro Display pour les titres
- SF Pro Text pour le corps
- Échelle typographique Apple (96px → 12px)

### Couleurs
- Background: `#000000` (dark), `#fbfbfd` (light)
- Text: `#1d1d1f` (dark), `#f5f5f7` (light)
- Accent: `#0071e3` (Apple Blue)
- Secondary: `#86868b`

### Animations
- Scroll-driven animations avec Framer Motion
- Transitions fluides (cubic-bezier)
- Parallax effects sur les sections

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev

# Build pour production
npm run build

# Prévisualiser le build
npm run preview
```

## 📂 Structure

```
src/
├── components/
│   ├── Navigation.jsx   # Nav bar avec blur effect
│   ├── Hero.jsx         # Section d'accueil
│   ├── Intro.jsx        # Section sticky avec stats
│   ├── Work.jsx         # Grille de projets
│   ├── About.jsx        # À propos
│   ├── Services.jsx     # Services offerts
│   ├── Testimonials.jsx # Témoignages clients
│   ├── FAQs.jsx         # Questions fréquentes
│   ├── Contact.jsx      # Formulaire de contact
│   └── Footer.jsx       # Pied de page
├── App.jsx
├── App.css
├── index.css            # Variables globales
└── main.jsx
```

## 🛠️ Technologies

- **React 18** — UI Framework
- **Framer Motion** — Animations
- **Vite** — Build tool
- **CSS3** — Styling moderne

## 🎯 Sections

1. **Hero** — Grande typographie avec gradient animé
2. **Intro** — Section sticky avec statistiques
3. **Work** — Grille de projets avec cards interactives
4. **About** — Présentation avec valeurs
5. **Services** — Grid de services avec hover effects
6. **Testimonials** — Carousel de témoignages
7. **FAQs** — Accordéon animé
8. **Contact** — Formulaire de contact moderne
9. **Footer** — Links et copyright

---

Créé avec ❤️ — Style Apple
