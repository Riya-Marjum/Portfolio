import { motion } from 'framer-motion';
import { GraduationCap, Award, BadgeCheck } from 'lucide-react';
import { EDUCATION, ACHIEVEMENTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './EducationAchievements.css';

export default function EducationAchievements() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Education &amp; Recognition"
          title="Academic foundation, awards &amp; certifications"
          subtitle="Strong computer science fundamentals complemented by hackathon wins, research recognition, and industry certifications."
        />

        <div className="edu-ach__grid">
          <motion.article
            className="edu-card glass-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="edu-card__badge-row">
              <div className="edu-card__icon" aria-hidden="true">
                <GraduationCap size={22} />
              </div>
              <span className="badge badge--accent">{EDUCATION.period}</span>
            </div>

            <h3 className="edu-card__degree">{EDUCATION.degree}</h3>
            <p className="edu-card__institution">{EDUCATION.institution}</p>
            <p className="edu-card__university">{EDUCATION.university}</p>

            <div className="edu-card__cgpa">
              <span className="edu-card__cgpa-label">Cumulative GPA</span>
              <span className="edu-card__cgpa-value">{EDUCATION.cgpa}</span>
            </div>
          </motion.article>

          <div className="ach-list">
            {ACHIEVEMENTS.map((item, idx) => {
              const isAward = item.category === 'Award';
              const Icon = isAward ? Award : BadgeCheck;
              return (
                <motion.article
                  key={item.id}
                  className="ach-card glass-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <div
                    className={`ach-card__icon ${isAward ? 'ach-card__icon--award' : 'ach-card__icon--cert'}`}
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </div>
                  <div className="ach-card__body">
                    <div className="ach-card__top">
                      <h3 className="ach-card__title">{item.title}</h3>
                      <span className="ach-card__category">{item.category}</span>
                    </div>
                    <p className="ach-card__detail">{item.detail}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
