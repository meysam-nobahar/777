import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  const onProductPage = location.pathname.startsWith('/products');
  const isHome = location.pathname === '/' && location.hash === '';
  const isProducts = onProductPage || location.hash === '#products';
  const isVerify = location.pathname === '/verify';
  const isAbout = location.pathname === '/' && location.hash === '#about';

  // Close the mobile menu whenever the visitor moves to another page or section.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.key]);

  // Escape closes the menu and returns keyboard focus to the menu button.
  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" to="/" aria-label={`${siteConfig.brandName} home`} onClick={closeMenu}>
          <span className="brand__name">{siteConfig.brandName}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          <Link
            className={`site-nav__link${isHome ? ' site-nav__link--active' : ''}`}
            to="/"
            aria-current={isHome ? 'page' : undefined}
          >
            Home
          </Link>
          <Link
            className={`site-nav__link${isProducts ? ' site-nav__link--active' : ''}`}
            to="/#products"
            aria-current={isProducts ? 'location' : undefined}
          >
            Products
          </Link>
          <Link
            className={`site-nav__link${isVerify ? ' site-nav__link--active' : ''}`}
            to="/verify"
            aria-current={isVerify ? 'page' : undefined}
          >
            Verify Product
          </Link>
          <Link
            className={`site-nav__link${isAbout ? ' site-nav__link--active' : ''}`}
            to="/#about"
            aria-current={isAbout ? 'location' : undefined}
          >
            About
          </Link>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile">
          <div className="container">
            <ul className="mobile-nav__list">
              <li>
                <Link
                  className={`mobile-nav__link${isHome ? ' mobile-nav__link--active' : ''}`}
                  to="/"
                  onClick={closeMenu}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  className={`mobile-nav__link${isProducts ? ' mobile-nav__link--active' : ''}`}
                  to="/#products"
                  onClick={closeMenu}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  className={`mobile-nav__link${isVerify ? ' mobile-nav__link--active' : ''}`}
                  to="/verify"
                  onClick={closeMenu}
                >
                  Verify Product
                </Link>
              </li>
              <li>
                <Link
                  className={`mobile-nav__link${isAbout ? ' mobile-nav__link--active' : ''}`}
                  to="/#about"
                  onClick={closeMenu}
                >
                  About
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
