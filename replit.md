# Garten & Landschaftsbau Portfolio Website

## Overview
A professional portfolio website for a landscaping and garden design business, showcasing services, projects, and contact information with multi-language support (German/English).

## Recent Changes (October 26, 2025)
### Website Beautification
The entire website has been modernized with enhanced visual design:

#### Typography Enhancements
- **Primary Font**: Upgraded to 'Poppins' (modern sans-serif) for body text
- **Heading Font**: Added 'Playfair Display' (elegant serif) for titles and headings
- Better font weights and sizes for improved hierarchy
- Enhanced line-height for better readability

#### Color & Visual Improvements
- **Gradients**: Added modern gradient backgrounds throughout
  - Hero section: Multi-tone green gradient
  - Services section: Subtle white to gray gradient
  - Contact section: Rich dark green gradient with subtle patterns
- **Shadows**: Enhanced box-shadows for depth (cards, images, modals)
- **Accent Lines**: Decorative gradient underlines for section titles

#### Animation & Interaction
- Smooth hover effects on all interactive elements
- Fade-in-up animations for cards with staggered delays
- Floating background elements in hero section
- Scale and transform effects on images and buttons
- Ripple effect on CTA buttons
- Rotating close button on modals

#### Component Enhancements
- **Header**: Glassmorphism effect with backdrop blur
- **Navigation**: Animated underline effect on hover
- **Language Toggle**: Pill-shaped buttons with gradient on active state
- **Hero Section**: Enhanced with floating decorative elements
- **Service Cards**: 
  - Animated progress circles
  - Hover lift effects
  - Gradient backgrounds on hover
  - Enlarged icons on interaction
- **Project Cards**: 
  - Smooth image zoom on hover
  - Gradient overlay color transition
  - Enhanced shadows
- **About Section**: Decorative border frame effect on image
- **Contact Section**: Glassmorphism cards with backdrop blur
- **Modals**: Slide-up animation with smooth transitions
- **Forms**: Focus states with glow effects

#### Responsive Design
- Improved mobile layouts
- Better spacing and sizing for tablets
- Optimized font sizes across breakpoints

#### Additional Polish
- Custom scrollbar styling
- Smooth scroll behavior
- Better border radius (more rounded, modern feel)
- Enhanced spacing and padding throughout

## Tech Stack
- **Framework**: React 18 with Vite
- **Styling**: Custom CSS with modern design patterns
- **Fonts**: Google Fonts (Poppins, Playfair Display)
- **Features**: 
  - Image carousel with smooth transitions
  - Modal dialogs for contact form and project galleries
  - Multi-language support (German/English)
  - Responsive design
  - Smooth animations and transitions

## Project Architecture
```
├── src/
│   ├── App.jsx          # Main React component with all functionality
│   ├── App.css          # Comprehensive styles with modern design
│   └── index.jsx        # React entry point
├── public/              # Static assets
├── attached_assets/     # Project images and logo
├── vite.config.js       # Vite configuration (port 5000)
└── package.json         # Dependencies
```

## Running the Project
1. The development server runs automatically via the "Development Server" workflow
2. Access at: http://localhost:5000
3. Hot module reloading is enabled for instant updates

## Features
- **Multi-language Support**: Toggle between German (DE) and English (EN)
- **Hero Carousel**: Auto-rotating image gallery with manual controls
- **Services Section**: Four service categories with animated progress indicators
- **Projects Gallery**: Clickable project categories that open image galleries in modals
- **About Section**: Company information with decorative image presentation
- **Contact Section**: Contact information display with modal form
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop

## Design Philosophy
The beautification focuses on creating a premium, professional appearance that reflects the quality of landscaping services:
- **Nature-inspired colors**: Green palette (#2d5016, #4a7c59, #7cb342)
- **Modern aesthetics**: Clean, spacious layout with subtle animations
- **Professional typography**: Elegant serif headings paired with readable sans-serif body text
- **User engagement**: Interactive elements encourage exploration
- **Visual hierarchy**: Clear structure guiding users through content
