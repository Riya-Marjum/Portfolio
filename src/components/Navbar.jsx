import { useState, useEffect } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label="Riya Marjum home">
          <span className="navbar__monogram" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="navbar__name">{PROFILE.name}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a
            href={PROFILE.resumePath}
            download="Riya_Marjum_Resume.pdf"
            className="btn btn-secondary btn-sm navbar__resume-btn"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="navbar__mobile"
          aria-label="Mobile navigation"
        >
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={PROFILE.resumePath}
                download="Riya_Marjum_Resume.pdf"
                className="btn btn-primary navbar__mobile-resume"
                onClick={handleLinkClick}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
