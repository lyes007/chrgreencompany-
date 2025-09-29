'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const heroHeight = window.innerHeight * 0.8; // 80% of viewport height
      setIsScrolled(scrollTop > heroHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Modern Topbar */}
      <div className="topbar d-none d-md-block">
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
      <nav className={`navbar navbar-expand-lg navbar-light sticky-top ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
        <div className="container">
          <Link href="/" className="navbar-brand">
            <Image src="/logo.png" alt="CHR Green Company" width={70} height={70} className="brand-logo" />
          </Link>
          
          <button 
            type="button" 
            className="navbar-toggler border-0" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
          >
            <span className={`navbar-toggler-icon ${isMenuOpen ? 'active' : ''}`}></span>
          </button>
          
          <div className={`navbar-collapse collapse ${isMenuOpen ? 'show' : ''}`}>
            <div className="navbar-nav ms-auto me-3">
              <Link href="/" className="nav-link active" onClick={() => setIsMenuOpen(false)}>Accueil</Link>
              <Link href="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>À Propos</Link>
              <Link href="/service" className="nav-link" onClick={() => setIsMenuOpen(false)}>Services</Link>
              <Link href="/project" className="nav-link" onClick={() => setIsMenuOpen(false)}>Projets</Link>
              <div className="nav-item dropdown">
                <a href="#" className="nav-link dropdown-toggle" onClick={(e) => e.preventDefault()}>Pages</a>
                <div className="dropdown-menu">
                  <Link href="/feature" className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Fonctionnalités</Link>
                  <Link href="/quote" className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Devis Gratuit</Link>
                  <Link href="/team" className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Notre Équipe</Link>
                  <Link href="/testimonial" className="dropdown-item" onClick={() => setIsMenuOpen(false)}>Témoignages</Link>
                </div>
              </div>
              <Link href="/contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
            </div>
            <div className="d-flex align-items-center">
              <Link href="#contact" className="btn btn-primary btn-cta" onClick={() => setIsMenuOpen(false)}>
                <i className="fas fa-calculator me-2"></i>
                <span className="d-none d-sm-inline">Devis Gratuit</span>
                <span className="d-sm-none">Devis</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
