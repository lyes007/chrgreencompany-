import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <div className="container-fluid bg-dark text-body footer mt-5 pt-5 wow fadeIn" data-wow-delay="0.1s">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Adresse</h5>
            <p className="mb-2">
              <i className="fa fa-map-marker-alt me-3"></i>Centre Misk, Appartement A17, Montplaisir 1073, Tunis
            </p>
            <p className="mb-2">
              <i className="fa fa-phone-alt me-3"></i>+216 99 229 799
            </p>
            <p className="mb-2">
              <i className="fa fa-envelope me-3"></i>bechir.chaabani@chrgreen.tn
            </p>
            <div className="d-flex pt-2">
              <a className="btn btn-square btn-outline-light btn-social" href="">
                <i className="fab fa-twitter"></i>
              </a>
              <a className="btn btn-square btn-outline-light btn-social" href="">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a className="btn btn-square btn-outline-light btn-social" href="">
                <i className="fab fa-youtube"></i>
              </a>
              <a className="btn btn-square btn-outline-light btn-social" href="">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Liens Rapides</h5>
            <Link className="btn btn-link" href="/about">À Propos</Link>
            <Link className="btn btn-link" href="/contact">Contact</Link>
            <Link className="btn btn-link" href="/service">Nos Services</Link>
            <Link className="btn btn-link" href="">Conditions</Link>
            <Link className="btn btn-link" href="">Support</Link>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Galerie de Projets</h5>
            <div className="row g-2">
              <div className="col-4">
                <Image className="img-fluid rounded" src="/img/gallery-1.jpg" alt="" width={100} height={100} />
              </div>
              <div className="col-4">
                <Image className="img-fluid rounded" src="/img/gallery-2.jpg" alt="" width={100} height={100} />
              </div>
              <div className="col-4">
                <Image className="img-fluid rounded" src="/img/gallery-3.jpg" alt="" width={100} height={100} />
              </div>
              <div className="col-4">
                <Image className="img-fluid rounded" src="/img/gallery-4.jpg" alt="" width={100} height={100} />
              </div>
              <div className="col-4">
                <Image className="img-fluid rounded" src="/img/gallery-5.jpg" alt="" width={100} height={100} />
              </div>
              <div className="col-4">
                <Image className="img-fluid rounded" src="/img/gallery-6.jpg" alt="" width={100} height={100} />
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4">Newsletter</h5>
            <p>Restez informé de nos dernières actualités et projets solaires.</p>
            <div className="position-relative mx-auto" style={{maxWidth: "400px"}}>
              <input className="form-control border-0 w-100 py-3 ps-4 pe-5" type="text" placeholder="Votre email" />
              <button type="button" className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="copyright">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; <Link href="#">CHR Green Company</Link>, All Right Reserved.
            </div>
            <div className="col-md-6 text-center text-md-end">
              Designed By <Link href="https://htmlcodex.com">HTML Codex</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
