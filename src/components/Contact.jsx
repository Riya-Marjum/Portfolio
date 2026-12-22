import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let&apos;s connect"
          subtitle="Open to full-stack developer roles, internships, and software engineering opportunities in the UAE and India."
        />

        <div className="contact__grid">
          <motion.div
            className="contact__info glass-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <h3 className="contact__panel-title">Contact Details</h3>
            <p className="contact__panel-subtitle">
              Reach out directly via email or phone, or connect on LinkedIn and GitHub.
            </p>

            <div className="contact__items">
              <div className="contact__item">
                <div className="contact__item-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div className="contact__item-text">
                  <span className="contact__item-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact__item-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="contact__copy-btn"
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact__item">
                <div className="contact__item-icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div className="contact__item-text">
                  <span className="contact__item-label">Phone</span>
                  <a href="tel:+971568033792" className="contact__item-value">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__item-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div className="contact__item-text">
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">
                    {PROFILE.location} ({PROFILE.visaStatus})
                  </span>
                </div>
              </div>
            </div>

            <div className="contact__socials">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label="Riya Marjum LinkedIn profile"
              >
                <LinkedInIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
                aria-label="Riya Marjum GitHub profile"
              >
                <GitHubIcon size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h3 className="contact__panel-title">Send a Message</h3>
            <p className="contact__panel-subtitle">
              No backend mail service is configured yet — submitting opens your default email client pre-filled with your message.
            </p>

            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Alex Sharma"
                  value={formState.name}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>

              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formState.email}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="contact-subject" className="contact__label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Full-Stack Developer Opportunity"
                value={formState.subject}
                onChange={handleChange}
                className="contact__input"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message" className="contact__label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Hi Riya, I'd love to connect regarding..."
                value={formState.message}
                onChange={handleChange}
                className="contact__input contact__textarea"
              />
            </div>

            <button type="submit" className="btn btn-primary contact__submit">
              <Send size={16} aria-hidden="true" />
              <span>Compose Email</span>
            </button>

            {submittedNotice && (
              <p className="contact__notice" role="status">
                Opening your email client to send to {PROFILE.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
