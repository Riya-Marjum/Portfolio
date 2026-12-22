import { PROFILE, NAV_LINKS } from '../data/portfolioData';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{PROFILE.name}</span>
          <span className="footer__role">{PROFILE.stackTagline}</span>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="footer__link">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="footer__copy">
          &copy; {CURRENT_YEAR} {PROFILE.name}. Built with React &amp; Vite.
        </p>
      </div>
    </footer>
  );
}
