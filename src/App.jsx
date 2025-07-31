
import { useState } from 'react'
import './App.css'

export default function App() {
  const [language, setLanguage] = useState('de')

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
        title: 'Garten & Landschaft',
        subtitle: 'Professionelle Planung, Begleitung und Ausführung',
        description: 'Wir machen Plannung, Begleitung und Ausführung im Bereich Garten und Landschaft.',
        cta: 'Projekt anfragen'
      },
      services: {
        title: 'Unsere Leistungen',
        planning: {
          title: 'Planung',
          description: 'Professionelle Gartenplanung nach Ihren Wünschen'
        },
        consulting: {
          title: 'Begleitung',
          description: 'Kompetente Beratung während der gesamten Projektlaufzeit'
        },
        execution: {
          title: 'Ausführung',
          description: 'Fachgerechte Umsetzung Ihrer Gartenträume'
        }
      },
      projects: {
        title: 'Unsere Projekte',
        subtitle: 'Entdecken Sie unsere realisierten Gartenprojekte'
      },
      about: {
        title: 'Über uns',
        description: 'Mit jahrelanger Erfahrung im Garten- und Landschaftsbau verwirklichen wir Ihre Visionen von einem perfekten Außenbereich. Von der ersten Planung bis zur finalen Umsetzung begleiten wir Sie professionell.'
      },
      contact: {
        title: 'Kontakt',
        subtitle: 'Lassen Sie uns Ihr nächstes Projekt besprechen',
        phone: 'Telefon',
        email: 'E-Mail',
        address: 'Adresse'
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
          description: 'Professional garden planning according to your wishes'
        },
        consulting: {
          title: 'Consulting',
          description: 'Competent advice throughout the entire project duration'
        },
        execution: {
          title: 'Execution',
          description: 'Professional implementation of your garden dreams'
        }
      },
      projects: {
        title: 'Our Projects',
        subtitle: 'Discover our realized garden projects'
      },
      about: {
        title: 'About Us',
        description: 'With years of experience in garden and landscape construction, we realize your visions of a perfect outdoor area. From initial planning to final implementation, we accompany you professionally.'
      },
      contact: {
        title: 'Contact',
        subtitle: 'Let us discuss your next project',
        phone: 'Phone',
        email: 'Email',
        address: 'Address'
      }
    }
  }

  const t = texts[language]

  const projects = [
    {
      id: 1,
      image: '/attached_assets/20210306_123121_1753981487974.jpg',
      title: language === 'de' ? 'Moderne Terrassengestaltung' : 'Modern Terrace Design'
    },
    {
      id: 2,
      image: '/attached_assets/20210510_171400_1753981487975.jpg',
      title: language === 'de' ? 'Perfekter Rasen' : 'Perfect Lawn'
    },
    {
      id: 3,
      image: '/attached_assets/20210712_115521_1753981487976.jpg',
      title: language === 'de' ? 'Naturstein Details' : 'Natural Stone Details'
    },
    {
      id: 4,
      image: '/attached_assets/20220617_154904_1753981487978.jpg',
      title: language === 'de' ? 'Garten mit Hecke' : 'Garden with Hedge'
    },
    {
      id: 5,
      image: '/attached_assets/20230706_194116_1753981487979.jpg',
      title: language === 'de' ? 'Moderne Gartenarchitektur' : 'Modern Garden Architecture'
    },
    {
      id: 6,
      image: '/attached_assets/20250707_164405_1753981487980.jpg',
      title: language === 'de' ? 'Rasenfläche Anlage' : 'Lawn Installation'
    }
  ]

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h2>🌿 Garten & Landschaft</h2>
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
          <button className="cta-button">{t.hero.cta}</button>
        </div>
        <div className="hero-image">
          <img src="/attached_assets/20230706_194116_1753981487979.jpg" alt="Garden project" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>{t.services.title}</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>{t.services.planning.title}</h3>
              <p>{t.services.planning.description}</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🤝</div>
              <h3>{t.services.consulting.title}</h3>
              <p>{t.services.consulting.description}</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔨</div>
              <h3>{t.services.execution.title}</h3>
              <p>{t.services.execution.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2>{t.projects.title}</h2>
          <p className="projects-subtitle">{t.projects.subtitle}</p>
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <h3>{project.title}</h3>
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

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Garten & Landschaft. Alle Rechte vorbehalten.</p>
        </div>
      </footer>
    </div>
  )
}
