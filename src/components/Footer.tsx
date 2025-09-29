import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="footer bg-dark text-light py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="footer-widget">
              <Link href="/" className="footer-logo">
                <Image src="/logo.png" alt="CHR Green Company" width={150} height={150} className="footer-brand-logo" />
              </Link>
              <p className="footer-description">
                CHR Green Company est votre partenaire de confiance pour toutes vos solutions 
                photovoltaïques. Installateur agréé ANME, nous transformons l&apos;énergie solaire 
                en opportunités durables.
              </p>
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
          <div className="col-lg-2 col-md-6">
            <div className="footer-widget">
              <h5 className="footer-title">Liens Rapides</h5>
              <ul className="footer-links">
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/about">À Propos</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/projects">Projets</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <h5 className="footer-title">Nos Services</h5>
              <ul className="footer-links">
                <li><Link href="/service">Installation Photovoltaïque</Link></li>
                <li><Link href="/service">Étude et Conception</Link></li>
                <li><Link href="/service">Maintenance</Link></li>
                <li><Link href="/service">Conseil Technique</Link></li>
                <li><Link href="/quote">Devis Gratuit</Link></li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <h5 className="footer-title">Contact</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Centre Misk, Appartement A17<br />Montplaisir 1073, Tunis</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone-alt"></i>
                  <span>+216 99 229 799</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>info@chrgreencompany.com</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-clock"></i>
                  <span>Lun - Ven : 08.00 - 17.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="footer-copyright">
              <p>&copy; 2024 CHR Green Company. Tous droits réservés.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="footer-legal">
              <Link href="/privacy">Politique de Confidentialité</Link>
              <Link href="/terms">Conditions d&apos;Utilisation</Link>
              <Link href="/cookies">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}