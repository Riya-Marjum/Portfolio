import { motion } from 'framer-motion';
import { Layout, Server, Database, Shield, Wrench, Layers } from 'lucide-react';
import { SKILL_CATEGORIES, CORE_CONCEPTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import './Skills.css';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  security: Shield,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Technologies &amp; engineering stack"
          subtitle="Structured across frontend interfaces, backend APIs, relational databases, application security, and developer tooling."
        />

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Layers;
            return (
              <motion.article
                key={category.id}
                className="skill-card glass-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <p className="skill-card__desc">{category.description}</p>
                  </div>
                </div>

                <ul className="skill-card__badges" aria-label={`${category.title} skills`}>
                  {category.items.map((skill) => (
                    <li key={skill} className="badge">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="skills__core glass-card"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <div className="skills__core-label">
            <Layers size={16} aria-hidden="true" />
            <span>Core Computer Science Foundations</span>
          </div>
          <ul className="skills__core-list">
            {CORE_CONCEPTS.map((concept) => (
              <li key={concept} className="badge badge--accent">
                {concept}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
