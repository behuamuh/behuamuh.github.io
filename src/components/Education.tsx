import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import type { ContentSchema } from '../data/content';
import { SpotlightCard } from './SpotlightCard';

interface EducationProps {
  content: ContentSchema['education'];
}

export function Education({ content }: EducationProps) {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            <span>{content.eyebrow}</span>
          </div>
          <h2 className="section-title">
            {content.titleStart} <span className="gradient-text">{content.titleHighlight}</span>
          </h2>
        </motion.div>

        <div className="edu-grid">
          {content.items.map((item, idx) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <SpotlightCard
                className="edu-card"
                spotlightColor={`${item.accent}2e`}
                style={{ height: '100%' }}
              >
                <div
                  className="edu-badge"
                  style={{
                    background: `linear-gradient(135deg, ${item.accent}55, ${item.accent}18)`,
                    color: '#fff',
                    boxShadow: `0 8px 24px ${item.accent}2e`,
                  }}
                >
                  {item.badge}
                </div>
                <div>
                  <div
                    className="edu-card__period"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <GraduationCap size={14} color={item.accent} />
                    {item.period}
                  </div>
                  <h3>{item.institution}</h3>
                  <div className="edu-card__degree">{item.degree}</div>
                  <p>{item.note}</p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
