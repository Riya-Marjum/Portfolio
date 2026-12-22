import { motion } from 'framer-motion';
import { Code2, ShieldCheck, Cpu } from 'lucide-react';
import { ABOUT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './About.css';

const HIGHLIGHT_ICONS = [Code2, ShieldCheck, Cpu];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Building secure, scalable applications from database to UI"
          subtitle="Computer Science graduate focused on clean architecture, RESTful backends, and responsive user experiences."
        />

        <div className="about__grid">
          <motion.div
            className="about__story glass-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            {ABOUT.summary.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <div className="about__highlights">
            {ABOUT.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.title}
                  className="about__highlight-card glass-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="about__highlight-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="about__highlight-title">{item.title}</h3>
                    <p className="about__highlight-detail">{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
