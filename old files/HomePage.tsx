'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      {/* Modern Hero Section */}
      <section className="hero-section position-relative overflow-hidden">
        <div className="hero-video-container">
          <video 
            className="hero-video" 
            autoPlay 
            muted 
            loop 
            playsInline
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la lecture vidéo.
          </video>
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
            <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-lg-10 col-xl-8">
                <div className="hero-badge">
                  <span className="badge-text">🏆 Installateur Agréé ANME</span>
                </div>
                <h1 className="hero-title">
                  <span className="title-highlight">CHR Green Company</span>
                  <br />
                  Leaders en Énergie Solaire
                </h1>
                <p className="hero-description">
                  Transformez votre énergie avec nos solutions photovoltaïques de pointe. 
                  Installation, maintenance et support technique pour systèmes solaires résidentiels et commerciaux.
                </p>
                <div className="hero-actions">
                  <Link href="#contact" className="btn btn-primary btn-lg me-3">
                    <i className="fas fa-calendar-alt me-2"></i>
                    Demander un Devis
                  </Link>
                  <Link href="#services" className="btn btn-outline-light btn-lg">
                    <i className="fas fa-play me-2"></i>
                    Découvrir nos Services
                  </Link>
                </div>
                <div className="hero-stats">
                  <div className="stat-item">
                    <span className="stat-number">3+</span>
                    <span className="stat-label">Années d'Expérience</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">4000+</span>
                    <span className="stat-label">Projets Réalisés</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">100%</span>
                    <span className="stat-label">Satisfaction Client</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-scroll-indicator">
          <div className="scroll-arrow">
            <i className="fas fa-chevron-down"></i>
        </div>
      </div>
      </section>

      {/* Modern Statistics Section */}
      <section className="stats-section py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-count="3453">0</h3>
                  <h5 className="stat-title">Clients Satisfaits</h5>
                  <p className="stat-description">Plus de 3 ans d'expérience dans l'installation photovoltaïque en Tunisie</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-count="4234">0</h3>
                  <h5 className="stat-title">Projets Réalisés</h5>
                  <p className="stat-description">Installations photovoltaïques résidentielles et commerciales certifiées ANME</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-award"></i>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-count="2027">0</h3>
                  <h5 className="stat-title">Agrément ANME</h5>
                  <p className="stat-description">Installateur certifié photovoltaïque jusqu'en 2027</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-tools"></i>
                </div>
                <div className="stat-content">
                  <h3 className="stat-number" data-count="15">0</h3>
                  <h5 className="stat-title">Techniciens Experts</h5>
                  <p className="stat-description">Équipe qualifiée pour installation et maintenance photovoltaïque</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern About Section */}
      <section className="about-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="about-image">
                <div className="image-wrapper">
                  <Image 
                    src="/img/about.jpg" 
                    alt="CHR Green Company - Équipe d'experts en énergie solaire" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                    className="about-img"
                  />
                  <div className="image-overlay">
                    <div className="play-button">
                      <i className="fas fa-play"></i>
                    </div>
                  </div>
                </div>
                <div className="experience-badge">
                  <span className="badge-number">3+</span>
                  <span className="badge-text">Années d'Expérience</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <div className="section-badge">
                  <span className="badge-text">À Propos de Nous</span>
                </div>
                <h2 className="section-title">
                  Leaders en Solutions <span className="text-primary">Photovoltaïques</span> en Tunisie
                </h2>
                <p className="section-description">
                  CHR Green Company est une SARL tunisienne spécialisée dans les solutions solaires photovoltaïques. 
                  Installateur agréé ANME avec plus de 3 ans d'expérience, nous transformons l'énergie solaire en 
                  opportunités durables pour nos clients.
                </p>
                <div className="features-list">
                  <div className="feature-item">
                    <div className="feature-icon">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Installation Certifiée</h5>
                      <p>Systèmes photovoltaïques certifiés ANME</p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Garantie Qualité</h5>
                      <p>Maintenance et support technique complet</p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">
                      <i className="fas fa-leaf"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Énergie Verte</h5>
                      <p>Solutions durables pour un avenir meilleur</p>
                    </div>
                  </div>
                </div>
                <div className="about-actions">
                  <Link href="/about" className="btn btn-primary btn-lg me-3">
                    <i className="fas fa-info-circle me-2"></i>
                    En Savoir Plus
                  </Link>
                  <Link href="#contact" className="btn btn-outline-primary btn-lg">
                    <i className="fas fa-phone me-2"></i>
                    Nous Contacter
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Services Section */}
      <section id="services" className="services-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <div className="section-badge">
              <span className="badge-text">Nos Services</span>
            </div>
            <h2 className="section-title">
              Pionniers des Solutions <span className="text-primary">Photovoltaïques</span> en Tunisie
            </h2>
            <p className="section-description">
              Découvrez notre gamme complète de services pour transformer votre énergie solaire en opportunités durables
            </p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/img-600x400-1.jpg" 
                    alt="Installation Photovoltaïque" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="service-img"
                  />
                  <div className="service-overlay">
                  <div className="service-icon">
                      <i className="fas fa-solar-panel"></i>
                    </div>
                  </div>
                </div>
                <div className="service-content">
                  <h4 className="service-title">Installation Photovoltaïque</h4>
                  <p className="service-description">
                    Installation de systèmes photovoltaïques certifiés ANME pour résidentiel et commercial.
                  </p>
                  <Link href="/service" className="service-link">
                    En Savoir Plus <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/img-600x400-2.jpg" 
                    alt="Étude et Conception" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="service-img"
                  />
                  <div className="service-overlay">
                  <div className="service-icon">
                      <i className="fas fa-drafting-compass"></i>
                    </div>
                  </div>
                </div>
                <div className="service-content">
                  <h4 className="service-title">Étude et Conception</h4>
                  <p className="service-description">
                    Dimensionnement de centrales et études de faisabilité pour vos projets solaires.
                  </p>
                  <Link href="/service" className="service-link">
                    En Savoir Plus <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/img-600x400-3.jpg" 
                    alt="Mise en Service" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="service-img"
                  />
                  <div className="service-overlay">
                  <div className="service-icon">
                      <i className="fas fa-bolt"></i>
                    </div>
                  </div>
                </div>
                <div className="service-content">
                  <h4 className="service-title">Mise en Service</h4>
                  <p className="service-description">
                    Commissioning et expertise technique pour vos installations solaires.
                  </p>
                  <Link href="/service" className="service-link">
                    En Savoir Plus <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/img-600x400-4.jpg" 
                    alt="Maintenance et Entretien" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="service-img"
                  />
                  <div className="service-overlay">
                  <div className="service-icon">
                      <i className="fas fa-tools"></i>
                    </div>
                  </div>
                </div>
                <div className="service-content">
                  <h4 className="service-title">Maintenance et Entretien</h4>
                  <p className="service-description">
                    Suivi de production et maintenance préventive/curative des équipements solaires.
                  </p>
                  <Link href="/service" className="service-link">
                    En Savoir Plus <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/img-600x400-5.jpg" 
                    alt="Conseil et Assistance" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="service-img"
                  />
                  <div className="service-overlay">
                  <div className="service-icon">
                      <i className="fas fa-lightbulb"></i>
                    </div>
                  </div>
                </div>
                <div className="service-content">
                  <h4 className="service-title">Conseil et Assistance</h4>
                  <p className="service-description">
                    Optimisation énergétique et démarches administratives pour subventions et raccordements.
                  </p>
                  <Link href="/service" className="service-link">
                    En Savoir Plus <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/img-600x400-6.jpg" 
                    alt="Solutions Intégrées" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="service-img"
                  />
                  <div className="service-overlay">
                  <div className="service-icon">
                      <i className="fas fa-cogs"></i>
                    </div>
                  </div>
                </div>
                <div className="service-content">
                  <h4 className="service-title">Solutions Intégrées</h4>
                  <p className="service-description">
                    Solutions complètes d'énergie solaire pour tous vos besoins résidentiels et commerciaux.
                  </p>
                  <Link href="/service" className="service-link">
                    En Savoir Plus <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="features-content">
                <div className="section-badge">
                  <span className="badge-text">Pourquoi Nous Choisir</span>
                      </div>
                <h2 className="section-title">
                  Systèmes Solaires Complets <span className="text-primary">Résidentiels & Commerciaux</span>
                </h2>
                <p className="section-description">
                  CHR Green Company est une SARL tunisienne spécialisée dans les solutions solaires photovoltaïques. 
                  Installateur agréé ANME avec plus de 3 ans d'expérience en Tunisie, nous offrons des solutions 
                  complètes et personnalisées.
                </p>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-check-circle"></i>
                      </div>
                    <div className="feature-info">
                      <h5>Qualité Services</h5>
                      <p>Excellence garantie</p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-user-check"></i>
                      </div>
                    <div className="feature-info">
                      <h5>Techniciens Experts</h5>
                      <p>Équipe qualifiée</p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-drafting-compass"></i>
                      </div>
                    <div className="feature-info">
                      <h5>Consultation Gratuite</h5>
                      <p>Étude personnalisée</p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <div className="feature-icon">
                      <i className="fas fa-headphones"></i>
                      </div>
                    <div className="feature-info">
                      <h5>Support Client</h5>
                      <p>Assistance 24/7</p>
                    </div>
                  </div>
                </div>
                <div className="features-actions">
                  <Link href="#contact" className="btn btn-primary btn-lg me-3">
                    <i className="fas fa-phone me-2"></i>
                    Demander un Devis
                  </Link>
                  <Link href="/about" className="btn btn-outline-primary btn-lg">
                    <i className="fas fa-info-circle me-2"></i>
                    En Savoir Plus
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="features-image">
                <div className="image-wrapper">
                  <Image 
                    src="/img/feature.jpg" 
                    alt="Systèmes solaires CHR Green Company" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                    className="features-img"
                  />
                  <div className="image-badge">
                    <div className="badge-content">
                      <i className="fas fa-award"></i>
                      <span>Certifié ANME</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Portfolio Section */}
      <section className="portfolio-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <div className="section-badge">
              <span className="badge-text">Nos Projets</span>
            </div>
            <h2 className="section-title">
              Découvrez Nos Derniers <span className="text-primary">Projets Solaires</span>
            </h2>
            <p className="section-description">
              Explorez notre portfolio de réalisations et découvrez comment nous transformons l'énergie solaire en solutions durables
            </p>
          </div>
          
          <div className="portfolio-filters text-center mb-5">
            <div className="filter-buttons">
              <button className="filter-btn active" data-filter="*">Tous les Projets</button>
              <button className="filter-btn" data-filter=".residential">Résidentiel</button>
              <button className="filter-btn" data-filter=".commercial">Commercial</button>
              <button className="filter-btn" data-filter=".maintenance">Maintenance</button>
            </div>
          </div>
          
          <div className="row g-4 portfolio-grid">
            <div className="col-lg-4 col-md-6 portfolio-item residential">
              <div className="portfolio-card">
                <div className="portfolio-image">
                  <Image 
                    src="/img/img-600x400-6.jpg" 
                    alt="Installation photovoltaïque résidentielle" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" data-bs-toggle="modal" data-bs-target="#portfolioModal">
                        <i className="fas fa-eye"></i>
                      </button>
                      <Link href="/project" className="action-btn">
                        <i className="fas fa-link"></i>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="portfolio-content">
                  <div className="portfolio-category">Résidentiel</div>
                  <h5 className="portfolio-title">Installation Photovoltaïque Villa</h5>
                  <p className="portfolio-description">Système 5kW pour villa familiale à Tunis</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 portfolio-item commercial">
              <div className="portfolio-card">
                <div className="portfolio-image">
                  <Image 
                    src="/img/img-600x400-5.jpg" 
                    alt="Installation photovoltaïque commerciale" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" data-bs-toggle="modal" data-bs-target="#portfolioModal">
                        <i className="fas fa-eye"></i>
                      </button>
                      <Link href="/project" className="action-btn">
                        <i className="fas fa-link"></i>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="portfolio-content">
                  <div className="portfolio-category">Commercial</div>
                  <h5 className="portfolio-title">Centrale Solaire Entreprise</h5>
                  <p className="portfolio-description">Installation 50kW pour entreprise industrielle</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 portfolio-item maintenance">
              <div className="portfolio-card">
                <div className="portfolio-image">
                  <Image 
                    src="/img/img-600x400-4.jpg" 
                    alt="Maintenance système photovoltaïque" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" data-bs-toggle="modal" data-bs-target="#portfolioModal">
                        <i className="fas fa-eye"></i>
                      </button>
                      <Link href="/project" className="action-btn">
                        <i className="fas fa-link"></i>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="portfolio-content">
                  <div className="portfolio-category">Maintenance</div>
                  <h5 className="portfolio-title">Maintenance Préventive</h5>
                  <p className="portfolio-description">Entretien et optimisation de performance</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 portfolio-item residential">
              <div className="portfolio-card">
                <div className="portfolio-image">
                  <Image 
                    src="/img/img-600x400-3.jpg" 
                    alt="Installation photovoltaïque maison" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" data-bs-toggle="modal" data-bs-target="#portfolioModal">
                        <i className="fas fa-eye"></i>
                      </button>
                      <Link href="/project" className="action-btn">
                        <i className="fas fa-link"></i>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="portfolio-content">
                  <div className="portfolio-category">Résidentiel</div>
                  <h5 className="portfolio-title">Maison Autonome</h5>
                  <p className="portfolio-description">Système complet avec stockage batterie</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 portfolio-item commercial">
              <div className="portfolio-card">
                <div className="portfolio-image">
                  <Image 
                    src="/img/img-600x400-1.jpg" 
                    alt="Centrale solaire commerciale" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" data-bs-toggle="modal" data-bs-target="#portfolioModal">
                        <i className="fas fa-eye"></i>
                      </button>
                      <Link href="/project" className="action-btn">
                        <i className="fas fa-link"></i>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="portfolio-content">
                  <div className="portfolio-category">Commercial</div>
                  <h5 className="portfolio-title">Parc Solaire Industriel</h5>
                  <p className="portfolio-description">Installation 100kW pour complexe industriel</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-5">
            <Link href="/project" className="btn btn-primary btn-lg">
              <i className="fas fa-th-large me-2"></i>
              Voir Tous les Projets
            </Link>
          </div>
        </div>
      </section>

      {/* Modern Quote Section */}
      <section id="contact" className="quote-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="quote-image">
                <div className="image-wrapper">
                  <Image 
                    src="/img/quote.jpg" 
                    alt="Demandez votre devis gratuit" 
                    fill 
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                    className="quote-img"
                  />
                  <div className="image-overlay">
                    <div className="quote-badge">
                      <i className="fas fa-gift"></i>
                      <span>Devis Gratuit</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="quote-content">
                <div className="quote-header">
                  <div className="section-badge">
                    <i className="fas fa-calculator me-2"></i>
                    <span className="badge-text">Demandez un Devis</span>
                  </div>
                  <h2 className="section-title">
                    Obtenez Votre <span className="text-primary">Devis Gratuit</span>
                  </h2>
                  <p className="section-description">
                    Transformez votre projet solaire en réalité. Notre équipe d'experts vous accompagne 
                    dans l'étude et la réalisation de votre installation photovoltaïque personnalisée.
                  </p>
                  
                  <div className="quote-benefits-preview">
                    <div className="benefit-preview">
                      <i className="fas fa-clock text-primary"></i>
                      <span>Réponse sous 24h</span>
                    </div>
                    <div className="benefit-preview">
                      <i className="fas fa-shield-alt text-primary"></i>
                      <span>100% Gratuit</span>
                    </div>
                    <div className="benefit-preview">
                      <i className="fas fa-user-check text-primary"></i>
                      <span>Expert dédié</span>
                    </div>
                  </div>
                </div>
                
                <form className="quote-form">
                  <div className="form-header">
                    <h3 className="form-title">
                      <i className="fas fa-user-edit me-2"></i>
                      Vos Informations
                    </h3>
                    <p className="form-subtitle">Remplissez le formulaire ci-dessous pour recevoir votre devis personnalisé</p>
                  </div>
                  
                  <div className="form-fields">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label">
                            <i className="fas fa-user me-2"></i>
                            Nom Complet *
                          </label>
                          <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Ex: Jean Dupont" 
                            required 
                          />
                          <div className="form-hint">Votre nom et prénom</div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label">
                            <i className="fas fa-envelope me-2"></i>
                            Email *
                          </label>
                          <input 
                            type="email" 
                            className="form-control" 
                            placeholder="Ex: jean.dupont@email.com" 
                            required 
                          />
                          <div className="form-hint">Nous vous enverrons le devis par email</div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label">
                            <i className="fas fa-phone me-2"></i>
                            Téléphone *
                          </label>
                          <input 
                            type="tel" 
                            className="form-control" 
                            placeholder="Ex: +216 99 123 456" 
                            required 
                          />
                          <div className="form-hint">Pour vous contacter rapidement</div>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label">
                            <i className="fas fa-home me-2"></i>
                            Type de Projet
                          </label>
                          <select className="form-select">
                            <option value="">Sélectionnez votre projet</option>
                            <option value="residential">🏠 Installation Résidentielle</option>
                            <option value="commercial">🏢 Installation Commerciale</option>
                            <option value="maintenance">🔧 Maintenance & Entretien</option>
                            <option value="consultation">💡 Consultation Gratuite</option>
                          </select>
                          <div className="form-hint">Choisissez le type de service</div>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-group">
                          <label className="form-label">
                            <i className="fas fa-comment-alt me-2"></i>
                            Détails du Projet
                          </label>
                          <textarea 
                            className="form-control" 
                            rows={4}
                            placeholder="Décrivez votre projet : surface disponible, consommation électrique, budget estimé, questions spécifiques..."
                          ></textarea>
                          <div className="form-hint">Plus de détails = devis plus précis</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="form-footer">
                    <div className="privacy-section">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="privacy" 
                          required 
                        />
                        <label className="form-check-label" htmlFor="privacy">
                          <i className="fas fa-shield-alt me-2"></i>
                          J'accepte la <Link href="/privacy" className="text-primary">politique de confidentialité</Link> et 
                          consens au traitement de mes données personnelles.
                        </label>
                      </div>
                    </div>
                    
                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary btn-lg btn-submit">
                        <i className="fas fa-paper-plane me-2"></i>
                        <span>Envoyer la Demande</span>
                        <div className="btn-loading">
                          <i className="fas fa-spinner fa-spin"></i>
                        </div>
                      </button>
                      
                      <div className="submit-guarantee">
                        <i className="fas fa-lock text-primary"></i>
                        <span>Données sécurisées • Devis gratuit • Sans engagement</span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}
