import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';

export default function Footer() {
  const { email, phone, address } = siteConfig.contact;
  const hasContact = Boolean(email || phone || address);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <Link className="site-footer__brand" to="/">
            {siteConfig.brandName}
          </Link>
          <nav className="site-footer__nav" aria-label="Footer">
            <Link to="/">Home</Link>
            <Link to="/#products">Products</Link>
            <Link to="/verify">Verify Product</Link>
            <Link to="/#about">About</Link>
          </nav>
        </div>

        {hasContact && (
          <ul className="site-footer__contact" aria-label="Contact information">
            {email && (
              <li>
                Email: <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
            {phone && <li>Phone: {phone}</li>}
            {address && <li>Address: {address}</li>}
          </ul>
        )}

        <p className="site-footer__origin">
          <img
            className="site-footer__flag"
            src="/images/canada-flag.svg"
            width="40"
            height="20"
            alt=""
            aria-hidden="true"
          />
          <span>{siteConfig.madeInCanadaLabel}</span>
        </p>
        <p className="site-footer__copyright">
          © {year} {siteConfig.brandName}
        </p>
      </div>
    </footer>
  );
}
