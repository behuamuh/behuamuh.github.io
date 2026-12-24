import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import type { ContentSchema, ExperienceCategory } from '../data/content';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceProps {
  content: ContentSchema['experience'];
}

export function Experience({ content }: ExperienceProps) {
  const [filter, setFilter] = useState<ExperienceCategory>('all');

  const visibleItems = content.items.filter((item) =>
    filter === 'all' ? true : item.category === filter,
  );

  return (
    <section id="experience" className="section">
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
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter experience">
          {content.filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-btn ${active ? 'filter-btn--active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {active && (
                  <motion.div
                    layoutId="expFilterPill"
                    className="filter-btn__pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>

        <div className="timeline">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={item.id}
                className="timeline-item"
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35 }}
              >
                <span
                  className="timeline-node"
                  style={{
                    background: item.accent,
                    boxShadow: `0 0 18px ${item.accent}`,
                  }}
                  aria-hidden="true"
                />

                <SpotlightCard
                  className="exp-card"
                  spotlightColor={`${item.accent}33`}
                >
                  <div className="exp-card__head">
                    <div className="exp-card__identity">
                      <div
                        className="company-badge"
                        style={{
                          background: `linear-gradient(135deg, ${item.accent}dd, ${item.accent}55)`,
                          boxShadow: `0 8px 24px ${item.accent}44`,
                        }}
                      >
                        {item.companyBadge}
                      </div>

                      <div>
                        <h3 className="exp-card__role">{item.role}</h3>
                        <div className="exp-card__company-row">
                          <span className="exp-card__company">{item.company}</span>
                          <span>·</span>
                          <span>{item.type}</span>
                          {item.current && (
                            <span className="badge-current">{content.currentBadge}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="exp-card__meta">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Calendar size={13} />
                        {item.period}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <MapPin size={13} />
                        {item.location} · {item.duration}
                      </span>
                    </div>
                  </div>

                  <p className="exp-card__summary">{item.summary}</p>

                  <ul className="exp-highlights">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <div className="tag-row" style={{ marginTop: 0 }}>
                    {item.stack.map((tech) => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
