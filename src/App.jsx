import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [language, setLanguage] = useState('de')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [showContactForm, setShowContactForm] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const heroImages = [
    '/attached_assets/hero-new.jpg',
    '/attached_assets/20230706_194116_1753981487979.jpg',
    '/attached_assets/20220617_154904_1753981487978.jpg',
    '/attached_assets/20210306_123121_1753981487974.jpg',
    '/attached_assets/20210510_171400_1753981487975.jpg',
    '/attached_assets/20210712_115521_1753981487976.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 4000) // Change image every 4 seconds

    return () => clearInterval(interval)
  }, [heroImages.length])

  const texts = {
    de: {
      nav: {
        home: 'Startseite',
        services: 'Leistungen',
        projects: 'Projekte',
        about: 'Über uns',
        contact: 'Kontakt'
      },
      hero: {
        title: 'Garten & Landschaftsbau',
        subtitle: 'Professionelle Planung, Begleitung und Ausführung',
        description: 'Wir machen Plannung, Begleitung und Ausführung im Bereich Garten und Landschaft.',
        cta: 'Projekt anfragen'
      },
      services: {
        title: 'Unsere Leistungen',
        planning: {
          title: 'Planung',
          description: 'Skizzenhafte Lösungsvorschläge, 3D-Visualisierung, Ausführungsplanung, Detail- und Werkzeichnungen, Bepflanzungspläne'
        },
        consulting: {
          title: 'Begleitung', 
          description: 'Entwicklung eines Pflegekonzeptes, Gehölz- und Baumpflege, Rasenpflege, Heckenschnitt, Formschnitt an Gehölzen, Beetpflege, Bodenarbeiten'
        },
        execution: {
          title: 'Ausführung',
          description: 'Treppen, Mauern, Terrassen, Plätze, Wege, Carports, Zäune, Pergolen, Schwimmteiche, Entwässerungseinrichtungen, Zisternen, Beregnungsanlagen, Neuanpflanzungen, Rasenneuanlage'
        },
        excavation: {
          title: 'Aushub',
          description: 'Professionelle Erdarbeiten, Bodenaushub und Geländemodellierung für Ihr Projekt'
        }
      },
      projects: {
        title: 'Unsere Projekte',
        subtitle: 'Entdecken Sie unsere realisierten Gartenprojekte'
      },
      about: {
        title: 'Über uns',
        description: 'Als erfahrenes Unternehmen im Garten- und Landschaftsbau verstehen wir uns als Ihr Partner für außergewöhnliche Außenräume. Unser Team verbindet handwerkliche Tradition mit innovativen Lösungen und nachhaltigen Ansätzen. Wir schaffen nicht nur Gärten, sondern Lebensräume, die Ihre Persönlichkeit widerspiegeln und sich harmonisch in die natürliche Umgebung einfügen. Jedes Projekt ist für uns eine neue Herausforderung, bei der wir unsere Leidenschaft für Natur und Design mit höchster Qualität und Zuverlässigkeit verbinden. Von der ersten Idee bis zur langfristigen Pflege stehen wir Ihnen mit unserem Fachwissen zur Seite.'
      },
      contact: {
        title: 'Kontakt',
        subtitle: 'Lassen Sie uns Ihr nächstes Projekt besprechen',
        phone: 'Telefon',
        email: 'E-Mail',
        address: 'Adresse',
        form: {
          title: 'Projekt anfragen',
          name: 'Name',
          email: 'E-Mail',
          phone: 'Telefon',
          project: 'Projektbeschreibung',
          send: 'Anfrage senden',
          close: 'Schließen'
        }
      }
    },
    en: {
      nav: {
        home: 'Home',
        services: 'Services',
        projects: 'Projects',
        about: 'About',
        contact: 'Contact'
      },
      hero: {
        title: 'Garden & Landscape',
        subtitle: 'Professional Planning, Consulting and Execution',
        description: 'We provide planning, consulting and execution in the field of gardens and landscapes.',
        cta: 'Request Project'
      },
      services: {
        title: 'Our Services',
        planning: {
          title: 'Planning',
          description: 'Sketch-like solution proposals, 3D visualization, execution planning, detail and working drawings, planting plans'
        },
        consulting: {
          title: 'Consulting',
          description: 'Development of a care concept, tree and shrub care, lawn care, hedge trimming, topiary work on woody plants, bed care, soil work'
        },
        execution: {
          title: 'Execution',
          description: 'Stairs, walls, terraces, squares, paths, carports, fences, pergolas, swimming ponds, drainage facilities, cisterns, irrigation systems, new plantings, new lawn installation'
        },
        excavation: {
          title: 'Excavation',
          description: 'Professional earthwork, soil excavation and terrain modeling for your project'
        }
      },
      projects: {
        title: 'Our Projects',
        subtitle: 'Discover our realized garden projects'
      },
      about: {
        title: 'About Us',
        description: 'As an experienced company in garden and landscape construction, we see ourselves as your partner for exceptional outdoor spaces. Our team combines traditional craftsmanship with innovative solutions and sustainable approaches. We don\'t just create gardens, but living spaces that reflect your personality and blend harmoniously into the natural environment. Every project is a new challenge for us, where we combine our passion for nature and design with the highest quality and reliability. From the first idea to long-term care, we support you with our expertise.'
      },
      contact: {
        title: 'Contact',
        subtitle: 'Let us discuss your next project',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        form: {
          title: 'Request Project',
          name: 'Name',
          email: 'Email',
          phone: 'Phone',
          project: 'Project Description',
          send: 'Send Request',
          close: 'Close'
        }
      }
    }
  }

  const t = texts[language]

  const projectCategories = [
    {
      id: 'terrassen',
      title: language === 'de' ? 'Moderne Terrassengestaltung' : 'Modern Terrace Design',
      image: '/attached_assets/20210306_123121_1753981487974.jpg',
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=500',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500',
        'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=500'
      ]
    },
    {
      id: 'rasen',
      title: language === 'de' ? 'Perfekter Rasen' : 'Perfect Lawn',
      image: '/attached_assets/20210510_171400_1753981487975.jpg',
      images: [
        'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500',
        'https://images.unsplash.com/photo-1574296310687-c6d5b3b5c2c9?w=500',
        'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=500',
        'https://images.unsplash.com/photo-1560707303-4e980ce876ad?w=500'
      ]
    },
    {
      id: 'naturstein',
      title: language === 'de' ? 'Naturstein Details' : 'Natural Stone Details',
      image: '/attached_assets/20210712_115521_1753981487976.jpg',
      images: [
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=500',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=500',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=500'
      ]
    },
    {
      id: 'poolbau',
      title: language === 'de' ? 'Poolbau' : 'Pool Construction',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500',
      images: [
        'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=500',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500',
        'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=500'
      ]
    }
  ]

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <img src="/attached_assets/logo_1753982524080.jpg" alt="Logo" />
          </div>
          <nav className="nav">
            <a href="#home">{t.nav.home}</a>
            <a href="#services">{t.nav.services}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="language-toggle">
            <button 
              className={language === 'de' ? 'active' : ''} 
              onClick={() => setLanguage('de')}
            >
              DE
            </button>
            <button 
              className={language === 'en' ? 'active' : ''} 
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>{t.hero.title}</h1>
          <h2>{t.hero.subtitle}</h2>
          <p>{t.hero.description}</p>
          <button className="cta-button" onClick={() => setShowContactForm(true)}>{t.hero.cta}</button>
        </div>
        <div className="hero-image">
          <div className="image-slider">
            {heroImages.map((image, index) => (
              <img 
                key={index}
                src={image} 
                alt={`Garden project ${index + 1}`}
                className={`slider-image ${index === currentImageIndex ? 'active' : ''}`}
              />
            ))}
            <div className="slider-dots">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}

      <section id="services" className="services">
        <div className="container">
          <h2>{t.services.title}</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-container">
                <div className="progress-circle progress-33">
                  <div className="service-icon">📋</div>
                </div>
              </div>
              <h3>{t.services.planning.title}</h3>
              <p>{t.services.planning.description}</p>
            </div>
            <div className="service-card">
              <div className="service-icon-container">
                <div className="progress-circle progress-66">
                  <div className="service-icon">🔨</div>
                </div>
              </div>
              <h3>{t.services.execution.title}</h3>
              <p>{t.services.execution.description}</p>
            </div>
            <div className="service-card">
              <div className="service-icon-container">
                <div className="progress-circle progress-100">
                  <div className="service-icon">🌿</div>
                </div>
              </div>
              <h3>{t.services.consulting.title}</h3>
              <p>{t.services.consulting.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="container">
          <h2>{t.projects.title}</h2>
          <p className="projects-subtitle">{t.projects.subtitle}</p>
          <div className="projects-grid">
            {projectCategories.map(category => (
              <div key={category.id} className="project-card" onClick={() => setSelectedCategory(category)}>
                <img src={category.image} alt={category.title} />
                <div className="project-overlay">
                  <h3>{category.title}</h3>
                  <div className="folder-icon">📁</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <h2>{t.about.title}</h2>
            <p>{t.about.description}</p>
          </div>
          <div className="about-image">
            <img src="/attached_assets/20220617_154904_1753981487978.jpg" alt="About us" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.subtitle}</p>
          <div className="contact-info">
            <div className="contact-item">
              <strong>{t.contact.phone}:</strong> +49 (0) 123 456 789
            </div>
            <div className="contact-item">
              <strong>{t.contact.email}:</strong> info@garten-landschaft.de
            </div>
            <div className="contact-item">
              <strong>{t.contact.address}:</strong> Musterstraße 123, 12345 Musterstadt
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="modal-overlay" onClick={() => setShowContactForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{t.contact.form.title}</h3>
              <button className="close-button" onClick={() => setShowContactForm(false)}>×</button>
            </div>
            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              alert(language === 'de' ? 'Vielen Dank für Ihre Anfrage! Wir werden uns bald bei Ihnen melden.' : 'Thank you for your request! We will contact you soon.');
              setShowContactForm(false);
            }}>
              <input type="text" placeholder={t.contact.form.name} required />
              <input type="email" placeholder={t.contact.form.email} required />
              <input type="tel" placeholder={t.contact.form.phone} />
              <textarea placeholder={t.contact.form.project} rows="5" required></textarea>
              <button type="submit" className="submit-button">{t.contact.form.send}</button>
            </form>
          </div>
        </div>
      )}

      {/* Project Category Modal */}
      {selectedCategory && (
        <div className="modal-overlay" onClick={() => setSelectedCategory(null)}>
          <div className="modal-content gallery-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedCategory.title}</h3>
              <button className="close-button" onClick={() => setSelectedCategory(null)}>×</button>
            </div>
            <div className="gallery-grid">
              {selectedCategory.images.map((image, index) => (
                <img key={index} src={image} alt={`${selectedCategory.title} ${index + 1}`} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Garten & Landschaft. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  )
}