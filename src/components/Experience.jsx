import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Experience"
          title="Internship &amp; professional training"
          subtitle="Hands-on industry training in Java full-stack development and applied machine learning."
        />

        <div className="experience__timeline">
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              className="experience__item glass-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="experience__header">
                <div className="experience__title-group">
                  <div className="experience__icon" aria-hidden="true">
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <span className="experience__type">{item.type}</span>
                    <h3 className="experience__role">{item.role}</h3>
                    <p className="experience__org">{item.organization}</p>
                  </div>
                </div>

                <div className="experience__meta">
                  <span className="experience__meta-item">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                  <span className="experience__meta-item">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              <ul className="experience__points">
                {item.points.map((point, pIdx) => (
                  <li key={pIdx} className="experience__point">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
