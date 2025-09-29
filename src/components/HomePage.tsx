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
                    <span className="stat-label">Années d&apos;Expérience</span>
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
                  <p className="stat-description">Plus de 3 ans d&apos;expérience dans l&apos;installation photovoltaïque en Tunisie</p>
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
                  <p className="stat-description">Installateur certifié photovoltaïque jusqu&apos;en 2027</p>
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
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-image">
                <div className="image-wrapper">
                  <Image 
                    src="/img/about.jpg" 
                    alt="À propos de CHR Green Company" 
                    width={600} 
                    height={400} 
                    className="about-img"
                  />
                  <div className="image-overlay">
                    <div className="play-button">
                      <i className="fas fa-play"></i>
                    </div>
          </div>
                  </div>
                <div className="experience-badge">
                  <div className="badge-number">3+</div>
                  <div className="badge-text">Années d&apos;Excellence</div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="section-badge">
                <span className="badge-text">À Propos de Nous</span>
              </div>
              <h2 className="section-title">
                Pionniers des Solutions <span className="text-primary">Photovoltaïques</span> en Tunisie
              </h2>
              <p className="section-description">
                CHR Green Company est une SARL tunisienne spécialisée dans les solutions solaires photovoltaïques. 
                Installateur agréé ANME avec plus de 3 ans d&apos;expérience, nous transformons l&apos;énergie solaire en 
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
                <Link href="/about" className="btn btn-primary me-3">
                  <i className="fas fa-info-circle me-2"></i>
                  En Savoir Plus
                </Link>
                <Link href="/contact" className="btn btn-outline-primary">
                  <i className="fas fa-phone me-2"></i>
                  Nous Contacter
                </Link>
                  </div>
                </div>
              </div>
            </div>
      </section>

      {/* Modern Services Section */}
      <section className="services-section py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <div className="section-badge">
                <span className="badge-text">Nos Services</span>
              </div>
              <h2 className="section-title">
                Solutions Complètes en <span className="text-primary">Énergie Solaire</span>
              </h2>
              <p className="section-description">
                Découvrez notre gamme complète de services pour transformer votre énergie solaire en opportunités durables
              </p>
            </div>
          </div>
          <div className="row g-4 mt-4">
            <div className="col-md-6 col-lg-4">
              <div className="service-card">
                <div className="service-image">
                  <Image 
                    src="/img/feature.jpg" 
                    alt="Installation Photovoltaïque" 
                    width={400} 
                    height={250} 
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
                    src="/img/img-600x400-1.jpg" 
                    alt="Étude et Conception" 
                    width={400} 
                    height={250} 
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
                    src="/solar-panel.jpg" 
                    alt="Maintenance et Entretien" 
                    width={400} 
                    height={250} 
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
          </div>
        </div>
      </section>

      {/* Modern Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="section-badge">
                <span className="badge-text">Nos Fonctionnalités</span>
                      </div>
              <h2 className="section-title">
                Pourquoi Choisir <span className="text-primary">CHR Green Company</span> ?
              </h2>
              <p className="section-description">
                Nous offrons des solutions complètes et personnalisées pour tous vos besoins en énergie solaire
              </p>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-certificate"></i>
                      </div>
                  <div className="feature-content">
                    <h5>Certification ANME</h5>
                    <p>Installateur agréé par l&apos;Agence Nationale pour la Maîtrise de l&apos;Énergie</p>
                    </div>
                  </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-clock"></i>
                      </div>
                  <div className="feature-content">
                    <h5>Installation Rapide</h5>
                    <p>Délais d&apos;installation optimisés pour votre satisfaction</p>
                      </div>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-headset"></i>
                  </div>
                  <div className="feature-content">
                    <h5>Support 24/7</h5>
                    <p>Assistance technique disponible à tout moment</p>
                    </div>
                  </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="fas fa-dollar-sign"></i>
                      </div>
                  <div className="feature-content">
                    <h5>Prix Compétitifs</h5>
                    <p>Tarifs transparents et compétitifs sur le marché</p>
                      </div>
                    </div>
                  </div>
              <div className="features-actions">
                <Link href="/feature" className="btn btn-primary">
                  <i className="fas fa-star me-2"></i>
                  Découvrir Plus
                </Link>
              </div>
                      </div>
            <div className="col-lg-6">
              <div className="features-image">
                <Image 
                  src="/img/img-600x400-3.jpg" 
                  alt="Fonctionnalités CHR Green Company" 
                  width={600} 
                  height={400} 
                  className="features-img"
                />
                <div className="image-badge">
                  <div className="badge-content">
                    <i className="fas fa-award"></i>
                    <span>Excellence Garantie</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
      </section>

      {/* Modern Portfolio Section */}
      <section className="portfolio-section py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <div className="section-badge">
                <span className="badge-text">Nos Projets</span>
              </div>
              <h2 className="section-title">
                Projets Réalisés avec <span className="text-primary">Excellence</span>
              </h2>
              <p className="section-description">
                Découvrez quelques-uns de nos projets photovoltaïques les plus réussis
              </p>
            </div>
          </div>
          <div className="portfolio-filters">
            <div className="filter-buttons">
              <button className="filter-btn active" data-filter="all">Tous</button>
              <button className="filter-btn" data-filter="residential">Résidentiel</button>
              <button className="filter-btn" data-filter="commercial">Commercial</button>
              <button className="filter-btn" data-filter="industrial">Industriel</button>
              </div>
            </div>
          <div className="row g-4 mt-4">
            <div className="col-md-6 col-lg-4">
              <div className="portfolio-card" data-category="residential">
                <div className="portfolio-image">
                  <Image 
                    src="/img/gallery-1.jpg" 
                    alt="Projet Résidentiel 1" 
                    width={400} 
                    height={300} 
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" title="Voir le projet">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Zoom">
                        <i className="fas fa-search-plus"></i>
                      </button>
          </div>
        </div>
      </div>
                <div className="portfolio-content">
                  <span className="portfolio-category">Résidentiel</span>
                  <h4 className="portfolio-title">Installation Villa Luxe</h4>
                  <p className="portfolio-description">Système 5kW avec onduleur hybride</p>
          </div>
            </div>
          </div>
            <div className="col-md-6 col-lg-4">
              <div className="portfolio-card" data-category="commercial">
                <div className="portfolio-image">
                  <Image 
                    src="/img/gallery-2.jpg" 
                    alt="Projet Commercial 1" 
                    width={400} 
                    height={300} 
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" title="Voir le projet">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Zoom">
                        <i className="fas fa-search-plus"></i>
                      </button>
                </div>
                </div>
              </div>
                <div className="portfolio-content">
                  <span className="portfolio-category">Commercial</span>
                  <h4 className="portfolio-title">Centrale Entreprise</h4>
                  <p className="portfolio-description">Installation 50kW pour PME</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="portfolio-card" data-category="residential">
                <div className="portfolio-image">
                  <Image 
                    src="/img/gallery-3.jpg" 
                    alt="Projet Résidentiel 2" 
                    width={400} 
                    height={300} 
                    className="portfolio-img"
                  />
                  <div className="portfolio-overlay">
                    <div className="portfolio-actions">
                      <button className="action-btn" title="Voir le projet">
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="action-btn" title="Zoom">
                        <i className="fas fa-search-plus"></i>
                      </button>
                </div>
                </div>
              </div>
                <div className="portfolio-content">
                  <span className="portfolio-category">Résidentiel</span>
                  <h4 className="portfolio-title">Maison Familiale</h4>
                  <p className="portfolio-description">Système 8kW avec stockage batterie</p>
              </div>
              </div>
            </div>
                </div>
              </div>
      </section>

      {/* Modern Quote Section */}
      <section className="quote-section py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="quote-image">
                <Image 
                  src="/img/quote.jpg" 
                  alt="Demandez un Devis" 
                  width={600} 
                  height={400} 
                  className="quote-img"
                />
                <div className="quote-badge">
                  <i className="fas fa-calculator"></i>
                  <span>Devis Gratuit</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="quote-content">
                <div className="quote-header">
                  <div className="section-badge">
                    <i className="fas fa-star me-2"></i>
                    <span className="badge-text">Demandez un Devis</span>
                  </div>
                  <h2 className="section-title">
                    Obtenez Votre <span className="text-primary">Devis Gratuit</span>
                  </h2>
                  <p className="section-description">
                    Transformez votre projet solaire en réalité. Notre équipe d&apos;experts vous accompagne dans 
                    l&apos;étude et la réalisation de votre installation photovoltaïque personnalisée.
                  </p>
                  <div className="quote-highlights">
                    <div className="highlight-item">
                      <i className="fas fa-solar-panel text-primary"></i>
                      <span>Installation sur mesure</span>
                    </div>
                    <div className="highlight-item">
                      <i className="fas fa-shield-alt text-primary"></i>
                      <span>Garantie 25 ans</span>
                    </div>
                    <div className="highlight-item">
                      <i className="fas fa-leaf text-primary"></i>
                      <span>Énergie verte</span>
                    </div>
                </div>
              </div>
                <div className="quote-benefits-preview">
                  <div className="benefit-preview">
                    <div className="benefit-icon">
                      <i className="fas fa-clock"></i>
                    </div>
                    <div className="benefit-content">
                      <h6>Devis personnalisé en 24h</h6>
                      <p>Réponse rapide et détaillée</p>
              </div>
            </div>
                  <div className="benefit-preview">
                    <div className="benefit-icon">
                      <i className="fas fa-chart-line"></i>
                    </div>
                    <div className="benefit-content">
                      <h6>Étude de faisabilité gratuite</h6>
                      <p>Analyse complète de votre projet</p>
                </div>
              </div>
                  <div className="benefit-preview">
                    <div className="benefit-icon">
                      <i className="fas fa-handshake"></i>
              </div>
                    <div className="benefit-content">
                      <h6>Accompagnement complet</h6>
                      <p>Du projet à la réalisation</p>
            </div>
          </div>
        </div>
                <form className="quote-form">
                  <div className="form-header">
                    <div className="form-icon">
                      <i className="fas fa-calculator"></i>
      </div>
                    <h3 className="form-title">Formulaire de Devis</h3>
                    <p className="form-subtitle">Remplissez ce formulaire pour recevoir votre devis personnalisé</p>
                    <div className="form-guarantee">
                      <i className="fas fa-shield-check text-primary"></i>
                      <span>100% gratuit et sans engagement</span>
              </div>
            </div>
                  <div className="form-fields">
                    <div className="form-group">
                      <label className="form-label">
                        <i className="fas fa-user"></i>
                        Nom Complet *
                      </label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Votre nom complet" 
                        required 
                      />
                      <div className="form-hint">Veuillez entrer votre nom et prénom</div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">
                        <i className="fas fa-envelope"></i>
                        Email *
                      </label>
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="votre@email.com" 
                        required 
                      />
                      <div className="form-hint">Nous vous enverrons le devis par email</div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">
                        <i className="fas fa-phone"></i>
                        Téléphone
                      </label>
                      <input 
                        type="tel" 
                        className="form-control" 
                        placeholder="+216 XX XXX XXX" 
                      />
                      <div className="form-hint">Pour un contact plus rapide</div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">
                        <i className="fas fa-home"></i>
                        Type de Projet
                      </label>
                      <select className="form-select">
                        <option value="">Sélectionnez le type</option>
                        <option value="residential">Résidentiel</option>
                        <option value="commercial">Commercial</option>
                        <option value="industrial">Industriel</option>
                      </select>
                      <div className="form-hint">Cela nous aide à personnaliser votre devis</div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">
                        <i className="fas fa-bolt"></i>
                        Puissance Souhaitée
                      </label>
                      <select className="form-select">
                        <option value="">Sélectionnez la puissance</option>
                        <option value="3kw">3 kW</option>
                        <option value="5kw">5 kW</option>
                        <option value="8kw">8 kW</option>
                        <option value="10kw">10 kW</option>
                        <option value="15kw">15 kW</option>
                        <option value="20kw">20 kW+</option>
                      </select>
                      <div className="form-hint">Estimation de vos besoins énergétiques</div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">
                        <i className="fas fa-comment"></i>
                        Message
                      </label>
                      <textarea 
                        className="form-control" 
                        rows={4} 
                        placeholder="Décrivez votre projet en détail..."
                      ></textarea>
                      <div className="form-hint">Plus de détails = devis plus précis</div>
                    </div>
                  </div>
                  <div className="form-footer">
                    <div className="privacy-section">
                      <div className="form-check">
                        <input 
                          type="checkbox" 
                          className="form-check-input" 
                          id="privacy" 
                          required 
                        />
                        <label className="form-check-label" htmlFor="privacy">
                          J&apos;accepte la <Link href="/privacy">politique de confidentialité</Link> et 
                          consens au traitement de mes données personnelles *
                        </label>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="btn btn-primary btn-lg btn-submit">
                        <i className="fas fa-paper-plane me-2"></i>
                        Envoyer la Demande
                      </button>
                      <div className="submit-guarantee">
                        <i className="fas fa-shield-alt"></i>
                        <span>Devis gratuit et sans engagement</span>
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