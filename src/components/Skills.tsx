import { motion } from 'framer-motion';
import type { ContentSchema } from '../data/content';
import { SpotlightCard } from './SpotlightCard';

interface SkillsProps {
  content: ContentSchema['skills'];
}

export function Skills({ content }: SkillsProps) {
  return (
    <section id="skills" className="section">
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
          <p className="section-subtitle">{content.subtitle}</p>
          <div className="skills-legend">
            <span className="skills-legend__dot" />
            <span>{content.legendCore}</span>
          </div>
        </motion.div>

        <div className="skills-grid">
          {content.groups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <SpotlightCard
                className="skill-group"
                spotlightColor={`${group.accent}2e`}
                style={{ height: '100%' }}
              >
                <div
                  style={{
                    width: 40,
                    height: 4,
                    borderRadius: 999,
                    background: group.accent,
                    marginBottom: 18,
                    boxShadow: `0 0 14px ${group.accent}`,
                  }}
                />
                <h3>{group.title}</h3>
                <p className="skill-group__desc">{group.description}</p>
                <div className="skill-chips">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className={`skill-chip ${skill.core ? 'skill-chip--core' : ''}`}
                    >
                      {skill.core && (
                        <span
                          className="skill-chip__dot"
                          style={{
                            background: group.accent,
                            boxShadow: `0 0 8px ${group.accent}`,
                          }}
                        />
                      )}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
