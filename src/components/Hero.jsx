import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__status-pill">
            <span className="hero__status-dot" aria-hidden="true" />
            <MapPin size={14} aria-hidden="true" />
            <span>
              {PROFILE.location} ({PROFILE.visaStatus}) • Open to India &amp; UAE
            </span>
          </div>

          <p className="hero__greeting">Hi, I&apos;m</p>
          <h1 className="hero__name">{PROFILE.name}</h1>
          <p className="hero__headline">{PROFILE.role}</p>
          <p className="hero__intro">{PROFILE.heroIntro}</p>

          <div className="hero__cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Contact Me</span>
            </a>
            <a
              href={PROFILE.resumePath}
              download="Riya_Marjum_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials" aria-label="Social and contact links">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="Riya Marjum LinkedIn profile"
            >
              <LinkedInIcon size={18} />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="Riya Marjum GitHub profile"
            >
              <GitHubIcon size={18} />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hero__social-link"
              aria-label={`Send email to ${PROFILE.email}`}
            >
              <Mail size={18} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          className="hero__visual"
          aria-label="Profile portrait"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__avatar-card glass-card">
            <div className="hero__avatar-ring" aria-hidden="true" />
            <div className="hero__avatar-frame">
              <img
                src="/profile.jpg"
                alt="Riya Marjum — Full-Stack Developer"
                className="hero__avatar-img"
                width="220"
                height="260"
                loading="eager"
              />
            </div>

            <div className="hero__avatar-meta">
              <p className="hero__avatar-title">{PROFILE.name}</p>
              <p className="hero__avatar-stack">{PROFILE.stackTagline}</p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
