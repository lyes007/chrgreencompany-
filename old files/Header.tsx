'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Modern Topbar */}
      <div className="topbar">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8">
              <div className="topbar-info">
                <div className="info-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Centre Misk, Appartement A17, Montplaisir 1073, Tunis</span>
                </div>
                <div className="info-item">
                  <i className="fas fa-clock"></i>
                  <span>Lun - Ven : 08.00 - 17.00</span>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="topbar-contact">
                <div className="contact-item">
                  <i className="fas fa-phone-alt"></i>
                  <span>+216 99 229 799</span>
                </div>
                <div className="social-links">
                  <a href="#" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="#" className="social-link">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light sticky-top">
        <div className="container">
          <Link href="/" className="navbar-brand">
            <Image src="/logo.png" alt="CHR Green Company" width={80} height={80} className="brand-logo" />
          </Link>
          
          <button 
            type="button" 
            className="navbar-toggler" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className={`navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
            <div className="navbar-nav ms-auto">
              <Link href="/" className="nav-link active">Accueil</Link>
              <Link href="/about" className="nav-link">À Propos</Link>
              <Link href="/service" className="nav-link">Services</Link>
              <Link href="/project" className="nav-link">Projets</Link>
              <div className="nav-item dropdown">
                <a href="#" className="nav-link dropdown-toggle">Pages</a>
                <div className="dropdown-menu">
                  <Link href="/feature" className="dropdown-item">Fonctionnalités</Link>
                  <Link href="/quote" className="dropdown-item">Devis Gratuit</Link>
                  <Link href="/team" className="dropdown-item">Notre Équipe</Link>
                  <Link href="/testimonial" className="dropdown-item">Témoignages</Link>
                </div>
              </div>
              <Link href="/contact" className="nav-link">Contact</Link>
            </div>
            <Link href="#contact" className="btn btn-primary btn-cta">
              <i className="fas fa-calculator me-2"></i>
              Devis Gratuit
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
